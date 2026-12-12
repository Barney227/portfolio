# Straightens a phone photo of a printed certificate into a clean scan (see AGENTS.md, "Certificates").
# -Quad: the 4 corners in the photo, clockwise from the certificate's top-left: x1,y1,x2,y2,x3,y3,x4,y4
# -White: x,y points (in the 1600x1131 output) that are plain paper, used to even out the lighting
# -Sat / -Contrast: whole-image colour boost (1.0 = none; about 1.5 / 1.06 worked well)
param([string]$In,[string]$Out,[string]$Quad,[string]$White,[double]$Sat=1.0,[double]$Contrast=1.0)
$cs = @'
using System; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices;
public static class Scan {
  public static Bitmap Warp(Bitmap src, double[] q, int W, int H) {
    double x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],x3=q[6],y3=q[7];
    double dx1=x1-x2, dx2=x3-x2, dx3=x0-x1+x2-x3, dy1=y1-y2, dy2=y3-y2, dy3=y0-y1+y2-y3;
    double den=dx1*dy2-dx2*dy1, g=(dx3*dy2-dx2*dy3)/den, h=(dx1*dy3-dx3*dy1)/den;
    double a=x1-x0+g*x1, b=x3-x0+h*x3, c=x0, d=y1-y0+g*y1, e=y3-y0+h*y3, f=y0;
    var sd=src.LockBits(new Rectangle(0,0,src.Width,src.Height),ImageLockMode.ReadOnly,PixelFormat.Format24bppRgb);
    int ss=sd.Stride; byte[] sb=new byte[ss*src.Height]; Marshal.Copy(sd.Scan0,sb,0,sb.Length); src.UnlockBits(sd);
    var dst=new Bitmap(W,H,PixelFormat.Format24bppRgb);
    var dd=dst.LockBits(new Rectangle(0,0,W,H),ImageLockMode.WriteOnly,PixelFormat.Format24bppRgb);
    int ds=dd.Stride; byte[] db=new byte[ds*H];
    for(int j=0;j<H;j++){ double v=(j+0.5)/H; for(int i=0;i<W;i++){ double u=(i+0.5)/W;
      double w=g*u+h*v+1, sx=(a*u+b*v+c)/w, sy=(d*u+e*v+f)/w;
      int ix=(int)Math.Floor(sx), iy=(int)Math.Floor(sy); double fx=sx-ix, fy=sy-iy;
      if(ix<0||iy<0||ix>=src.Width-1||iy>=src.Height-1) continue;
      for(int ch=0;ch<3;ch++){
        double val=sb[iy*ss+ix*3+ch]*(1-fx)*(1-fy)+sb[iy*ss+(ix+1)*3+ch]*fx*(1-fy)+sb[(iy+1)*ss+ix*3+ch]*(1-fx)*fy+sb[(iy+1)*ss+(ix+1)*3+ch]*fx*fy;
        db[j*ds+i*3+ch]=(byte)Math.Max(0,Math.Min(255,val)); } } }
    Marshal.Copy(db,0,dd.Scan0,db.Length); dst.UnlockBits(dd); return dst; }
  public static void Flat(Bitmap bm, int[] pts, int r, double white, double gamma) {
    int W=bm.Width,H=bm.Height; var bd=bm.LockBits(new Rectangle(0,0,W,H),ImageLockMode.ReadWrite,PixelFormat.Format24bppRgb);
    int s=bd.Stride; byte[] b=new byte[s*H]; Marshal.Copy(bd.Scan0,b,0,b.Length);
    int n=pts.Length/2; double[][] coef=new double[3][];
    for(int ch=0;ch<3;ch++){ double[,] A=new double[4,4]; double[] y=new double[4];
      for(int k=0;k<n;k++){ int px=pts[2*k],py=pts[2*k+1]; double sum=0; int cnt=0;
        for(int j=py-r;j<=py+r;j++) for(int i=px-r;i<=px+r;i++){ sum+=b[j*s+i*3+ch]; cnt++; }
        double v=sum/cnt, X=px/(double)W, Y=py/(double)H; double[] f={1,X,Y,X*Y};
        for(int p=0;p<4;p++){ y[p]+=f[p]*v; for(int q=0;q<4;q++) A[p,q]+=f[p]*f[q]; } }
      coef[ch]=Solve(A,y); }
    for(int j=0;j<H;j++){ double Y=j/(double)H; for(int i=0;i<W;i++){ double X=i/(double)W;
      for(int ch=0;ch<3;ch++){ double[] c=coef[ch]; double bg=c[0]+c[1]*X+c[2]*Y+c[3]*X*Y;
        double v=Math.Pow(Math.Min(1.0,b[j*s+i*3+ch]/bg),gamma)*white; b[j*s+i*3+ch]=(byte)Math.Max(0,Math.Min(255,v)); } } }
    Marshal.Copy(b,0,bd.Scan0,b.Length); bm.UnlockBits(bd); }
  // Whole-image colour boost: saturation around each pixel's grey, then a gentle S-curve for contrast.
  public static void Vivid(Bitmap bm, double sat, double contrast) {
    int W=bm.Width,H=bm.Height; var bd=bm.LockBits(new Rectangle(0,0,W,H),ImageLockMode.ReadWrite,PixelFormat.Format24bppRgb);
    int s=bd.Stride; byte[] b=new byte[s*H]; Marshal.Copy(bd.Scan0,b,0,b.Length);
    for(int j=0;j<H;j++) for(int i=0;i<W;i++){ int o=j*s+i*3;
      double B=b[o],G=b[o+1],R=b[o+2], Y=0.299*R+0.587*G+0.114*B;
      double[] c={B,G,R};
      for(int k=0;k<3;k++){ double v=Y+(c[k]-Y)*sat; v=v/255.0; v=0.5+(v-0.5)*contrast; v=Math.Max(0,Math.Min(1,v)); b[o+k]=(byte)(v*255+0.5); } }
    Marshal.Copy(b,0,bd.Scan0,b.Length); bm.UnlockBits(bd); }
  static double[] Solve(double[,] A,double[] y){ int n=4; double[,] M=new double[n,n+1];
    for(int i=0;i<n;i++){ for(int j=0;j<n;j++) M[i,j]=A[i,j]; M[i,n]=y[i]; }
    for(int i=0;i<n;i++){ int p=i; for(int k=i+1;k<n;k++) if(Math.Abs(M[k,i])>Math.Abs(M[p,i])) p=k;
      for(int j=0;j<=n;j++){ double t=M[i,j]; M[i,j]=M[p,j]; M[p,j]=t; }
      for(int k=0;k<n;k++) if(k!=i){ double f=M[k,i]/M[i,i]; for(int j=0;j<=n;j++) M[k,j]-=f*M[i,j]; } }
    double[] x=new double[n]; for(int i=0;i<n;i++) x[i]=M[i,n]/M[i,i]; return x; }
}
'@
Add-Type -TypeDefinition $cs -ReferencedAssemblies System.Drawing
$bmp=New-Object System.Drawing.Bitmap $In
$o=[Scan]::Warp($bmp,[double[]]($Quad -split ','),1600,1131); $bmp.Dispose()
[Scan]::Flat($o,[int[]]($White -split ','),10,250,1.15)
if($Sat -ne 1.0 -or $Contrast -ne 1.0){ [Scan]::Vivid($o,$Sat,$Contrast) }
$codec=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | ? { $_.MimeType -eq 'image/jpeg' }; $ep=New-Object System.Drawing.Imaging.EncoderParameters 1; $ep.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]86)
$o.Save($Out,$codec,$ep); $o.Dispose(); "{0:N0} KB" -f ((Get-Item $Out).Length/1KB)
