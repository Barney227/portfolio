param(
  [string]$In, [string]$Out,
  [int]$CropX = 0, [int]$CropY = 80, [int]$CropW = 1024, [int]$CropH = 1229,
  [double]$Cell = 6, [double]$Gamma = 1.0, [double]$White = 0.90, [double]$Black = 0.08,
  [switch]$Dark, [double]$BgCut = 0.93, [double]$Floor = 0.12,
  [int]$EdgePasses = 2, [double]$EdgeCut = 0.5
)
Add-Type -AssemblyName System.Drawing
$W = 400; $H = 480
$cols = [int][math]::Ceiling($W / $Cell) + 1
$rows = [int][math]::Ceiling($H / $Cell) + 1

$src = [System.Drawing.Image]::FromFile($In)
$small = New-Object System.Drawing.Bitmap $cols, $rows
$g = [System.Drawing.Graphics]::FromImage($small)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$dest = New-Object System.Drawing.Rectangle 0, 0, $cols, $rows
$g.DrawImage($src, $dest, $CropX, $CropY, $CropW, $CropH, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose(); $src.Dispose()

$maxR = $Cell * 0.62
# Background = near-white cells connected to the top row or side edges (flood fill)
$lum = New-Object 'double[,]' $cols, $rows
for ($r = 0; $r -lt $rows; $r++) { for ($c = 0; $c -lt $cols; $c++) {
  $p = $small.GetPixel($c, $r); $lum[$c, $r] = (0.2126 * $p.R + 0.7152 * $p.G + 0.0722 * $p.B) / 255 } }
$bg = New-Object 'bool[,]' $cols, $rows
$q = New-Object System.Collections.Generic.Queue[int[]]
for ($c = 0; $c -lt $cols; $c++) { $q.Enqueue(@($c, 0)) }
for ($r = 0; $r -lt $rows; $r++) { $q.Enqueue(@(0, $r)); $q.Enqueue(@(($cols - 1), $r)) }
while ($q.Count -gt 0) {
  $n = $q.Dequeue(); $c = $n[0]; $r = $n[1]
  if ($c -lt 0 -or $r -lt 0 -or $c -ge $cols -or $r -ge $rows) { continue }
  if ($bg[$c, $r] -or $lum[$c, $r] -lt $BgCut) { continue }
  $bg[$c, $r] = $true
  $q.Enqueue(@(($c + 1), $r)); $q.Enqueue(@(($c - 1), $r)); $q.Enqueue(@($c, ($r + 1))); $q.Enqueue(@($c, ($r - 1)))
}
# Trim the anti-aliased rim: bright subject cells touching the background
for ($pass = 0; $pass -lt $EdgePasses; $pass++) {
  $trim = @()
  for ($r = 0; $r -lt $rows; $r++) { for ($c = 0; $c -lt $cols; $c++) {
    if ($bg[$c, $r] -or $lum[$c, $r] -lt $EdgeCut) { continue }
    $touch = ($c -gt 0 -and $bg[($c - 1), $r]) -or ($c -lt $cols - 1 -and $bg[($c + 1), $r]) -or
             ($r -gt 0 -and $bg[$c, ($r - 1)]) -or ($r -lt $rows - 1 -and $bg[$c, ($r + 1)])
    if ($touch) { $trim += ,@($c, $r) } } }
  foreach ($t in $trim) { $bg[$t[0], $t[1]] = $true }
}
$sb = New-Object System.Text.StringBuilder
[void]$sb.Append("<svg xmlns=`"http://www.w3.org/2000/svg`" viewBox=`"0 0 $W $H`">")
$inv = [System.Globalization.CultureInfo]::InvariantCulture
for ($r = 0; $r -lt $rows; $r++) {
  for ($c = 0; $c -lt $cols; $c++) {
    $L = $lum[$c, $r]
    if ($Dark) {
      if ($bg[$c, $r]) { continue }
      # dots follow lightness; a floor keeps dark areas (hair, suit) visible as a silhouette
      $t = ($L - $Black) / ($White - $Black)
      if ($t -lt $Floor) { $t = $Floor }
    } else {
      # stretch contrast: >= White is paper, <= Black is solid
      $t = ($White - $L) / ($White - $Black)
      if ($t -le 0.04) { continue }
    }
    if ($t -gt 1) { $t = 1 }
    $rad = $maxR * [math]::Pow($t, $Gamma * 0.5)
    $x = $c * $Cell + (($r % 2) * $Cell / 2)
    $y = $r * $Cell
    [void]$sb.Append('<circle cx="' + $x.ToString('0.#', $inv) + '" cy="' + $y.ToString('0.#', $inv) + '" r="' + $rad.ToString('0.##', $inv) + '"/>')
  }
}
[void]$sb.Append('</svg>')
$small.Dispose()
[System.IO.File]::WriteAllText($Out, $sb.ToString())
"cols=$cols rows=$rows bytes=$((Get-Item $Out).Length)"
