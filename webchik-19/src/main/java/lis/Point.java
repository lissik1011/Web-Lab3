package lis;

import java.io.Serializable;
import java.math.BigDecimal;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "points")
public class Point implements Serializable{
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

    @Column(nullable = false)
    private BigDecimal x = new BigDecimal(0);

    @Column(nullable = false)
    private int y = 0;

    @Column(nullable = false)
    private float r = 0;

    @Column(nullable = false)
    private boolean result = false;

    @Column()
    private String date = null;
    
    @Column(nullable = false)
    private long nano = 0;
    


    public void checkPoint() {
        
        if (x.compareTo(new BigDecimal(-3)) < 0 || x.compareTo(new BigDecimal(3)) > 0) {
            throw new IllegalArgumentException("Некорректное X");
        }
        if (y < -2 || y > 2) {
            throw new IllegalArgumentException("Некорректное Y");
        }

        BigDecimal R = new BigDecimal(r);
        BigDecimal Y = new BigDecimal(y);
        BigDecimal zero = BigDecimal.ZERO;
        BigDecimal halfR = R.divide(BigDecimal.valueOf(2));

        boolean inArea = false;

        // I
        if (x.compareTo(zero) >= 0 && Y.compareTo(zero) >= 0) {
            BigDecimal x2 = x.multiply(x);
            BigDecimal y2 = Y.multiply(Y);
            BigDecimal r2 = halfR.multiply(halfR);
            if (x2.add(y2).compareTo(r2) <= 0) {
                inArea = true;
            }
        }

        // II
        if (x.compareTo(zero) <= 0 && Y.compareTo(zero) >= 0) {
            if (Y.compareTo(x.add(R)) <= 0 && x.compareTo(zero) <= 0) {
                inArea = true;
            }
        }

        // III
        if (x.compareTo(BigDecimal.ZERO) <= 0 && x.compareTo(R.negate().divide(BigDecimal.valueOf(2))) >= 0
            && Y.compareTo(R.negate()) >= 0 && Y.compareTo(BigDecimal.ZERO) <= 0) {
            inArea = true;
        }

        result = inArea;
    }


    public Point() {
        this.x = new BigDecimal(0);
        this.y = 0;
        this.r = 2;
        this.result = false;
        this.date = null;
        this.nano = 0;
    }

    public Point(BigDecimal x, int y, float r, boolean result) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.result = result;
    }

    public Point(BigDecimal x, int y, float r, boolean result, String date, long nano) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.result = result;
        this.date = date;
        this.nano = nano;
    }

    public Point(BigDecimal x, int y, float r) {
        this.x = x;
        this.y = y;
        this.r = r;
    }

    public Point(String x, String y, String r) {
        this.x = new BigDecimal(x);
        this.y = Integer.parseInt(y);
        this.r = Float.parseFloat(r);
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setX(BigDecimal x) {
        this.x = x;
    }

    public void setY(int y) {
        this.y = y;
    }

    public void setR(float r) {
        this.r = r;
    }

    public void setResult(boolean result) {
        this.result = result;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public void setNano(long nano) {
        this.nano = nano;
    }

    public int getId() {
        return id;
    }

    public BigDecimal getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    public float getR() {
        return r;
    }

    public boolean getResult() {
        return result;
    }

    public String getDate() {
        return date;
    }

    public long getNano() {
        return nano;
    }

    @Override
    public String toString() {
        return String.format(
            "Point:\nX=%s,\nY=%s,\nR=%s,\nresult=%s,\ndate=%s,\ndiration=%s\n",
            this.x,
            this.y,
            this.r,
            result,
            date,
            nano
        );
    }

    public String toHtml() {
        String content = """
            <tr>
                <td>%s</td>
                <td>%s</td>
                <td>%s</td>
                <td>%s</td>
                <td>%s</td>
                <td>%sμs</td>
            </tr>
            """.formatted(this.r, this.x, this.y, result, date, nano);
        return content;
    }
}
