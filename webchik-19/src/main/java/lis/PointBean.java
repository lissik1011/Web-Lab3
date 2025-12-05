package lis;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import javax.annotation.PostConstruct;
import javax.faces.bean.ApplicationScoped;
import javax.faces.bean.ManagedBean;
import javax.persistence.*;

@ManagedBean(name="pointBean")
@ApplicationScoped
public class PointBean implements Serializable {
    private static final long serialVersionUID = 1L;

    private EntityManager entityMgrObj = Persistence.createEntityManagerFactory("Point").createEntityManager();

    private List<Point> points = Collections.synchronizedList(new ArrayList<>());
    private Point newPoint = new Point();
    private Point oldPoint = new Point(BigDecimal.ZERO, 0, 2, true);
    
    @PostConstruct
    public void init() {
        loadPoints();
    }
    
    public void loadPoints() {
        EntityTransaction transactionObj = entityMgrObj.getTransaction();
        transactionObj.begin();
        this.points = entityMgrObj.createQuery("SELECT p FROM Point p", Point.class).getResultList();
        transactionObj.commit();
    }

    public void clearData() {
        EntityTransaction transactionObj = entityMgrObj.getTransaction();
        transactionObj.begin();
        entityMgrObj.createQuery("DELETE FROM Point").executeUpdate();
        this.points.clear();
        transactionObj.commit();
    }

    public void addPoint() throws IllegalArgumentException{
        long start = System.nanoTime();

        EntityTransaction transactionObj = entityMgrObj.getTransaction();
        transactionObj.begin();

        try {
            newPoint.checkPoint();
            points.add(0, newPoint);
            entityMgrObj.persist(newPoint);
            newPoint.setNano((System.nanoTime() - start)/1000000);
            newPoint.setDate(LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss dd.MM.yyyy")));
    
            transactionObj.commit();
    
            oldPoint = newPoint;
            newPoint = new Point();     
               
        } catch (Exception e) {
            transactionObj.commit();
            newPoint = new Point();
            // FacesContext.getCurrentInstance().addMessage(null,
            // new FacesMessage(FacesMessage.SEVERITY_ERROR, e.getMessage(), e.getMessage()));
        }
    }

    public EntityManager getEntityMgrObj() {
        return entityMgrObj;
    }

    public void setEntityMgrObj(EntityManager entityMgrObj) {
        this.entityMgrObj = entityMgrObj;
    }
    
    public void setNewpoint(Point newPoint) {
        this.newPoint = newPoint;
    }

    public void setOldpoint(Point oldPoint) {
        this.oldPoint = oldPoint;
    }

    public void setPoints(List<Point> points) {
        this.points = points;
    }

    public List<Point> getPoints() {
        return points;
    }
    
    public Point getNewPoint() {
        return newPoint;
    }

    public Point getOldPoint() {
        return oldPoint;
    }

}
