import javax.imageio.ImageIO; import java.io.File; import java.awt.*; import java.awt.geom.Ellipse2D; import java.awt.image.BufferedImage;
public class MakeIcons {
  static BufferedImage scale(BufferedImage src, int s) {   // high-quality step-down
    BufferedImage cur = src; int w = src.getWidth();
    while (w / 2 >= s) { w /= 2; BufferedImage n = new BufferedImage(w, w, BufferedImage.TYPE_INT_ARGB); Graphics2D g = n.createGraphics();
      g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC); g.drawImage(cur, 0, 0, w, w, null); g.dispose(); cur = n; }
    BufferedImage n = new BufferedImage(s, s, BufferedImage.TYPE_INT_ARGB); Graphics2D g = n.createGraphics();
    g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC); g.drawImage(cur, 0, 0, s, s, null); g.dispose(); return n;
  }
  public static void main(String[] a) throws Exception {
    BufferedImage logo = ImageIO.read(new File(a[0])); String res = a[1];
    String[] d = {"mdpi","hdpi","xhdpi","xxhdpi","xxxhdpi"}; double[] k = {1, 1.5, 2, 3, 4};
    for (int i = 0; i < d.length; i++) {
      String dir = res + "/mipmap-" + d[i] + "/";
      int fc = (int)Math.round(108 * k[i]), fl = (int)Math.round(66 * k[i]);   // logo v2: the whole mark (swoosh too) inside the 72 dp visible circle
      BufferedImage fg = new BufferedImage(fc, fc, BufferedImage.TYPE_INT_ARGB); Graphics2D gf = fg.createGraphics();
      gf.drawImage(scale(logo, fl), (fc - fl) / 2, (fc - fl) / 2, null); gf.dispose();
      ImageIO.write(fg, "png", new File(dir + "ic_launcher_foreground.png"));
      int s = (int)Math.round(48 * k[i]); BufferedImage sq = new BufferedImage(s, s, BufferedImage.TYPE_INT_ARGB);   // legacy icons: background + logo at 66/72
      { Graphics2D gs = sq.createGraphics(); gs.setColor(new Color(0x0A, 0x30, 0x44)); gs.fillRect(0, 0, s, s); int ls = s * 66 / 72; gs.drawImage(scale(logo, ls), (s - ls) / 2, (s - ls) / 2, null); gs.dispose(); }
      ImageIO.write(sq, "png", new File(dir + "ic_launcher.png"));
      BufferedImage r = new BufferedImage(s, s, BufferedImage.TYPE_INT_ARGB); Graphics2D g = r.createGraphics();
      g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON); g.setClip(new Ellipse2D.Double(0, 0, s, s)); g.drawImage(sq, 0, 0, null); g.dispose();
      ImageIO.write(r, "png", new File(dir + "ic_launcher_round.png"));
    }
  }
}
