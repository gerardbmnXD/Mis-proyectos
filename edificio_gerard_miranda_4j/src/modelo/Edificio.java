
package modelo;


public class Edificio {
    
    //alcance
    private int id;
    private String dir;
    private int can_pis;
    private boolean antisis;
    private String tipo_uso;

    public Edificio(int id, String dir, int can_pis, boolean antisis, String tipo_uso) {
        this.id = id;
        this.dir = dir;
        this.can_pis = can_pis;
        this.antisis = antisis;
        this.tipo_uso = tipo_uso;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getDir() {
        return dir;
    }

    public void setDir(String dir) {
        this.dir = dir;
    }

    public int getCan_pis() {
        return can_pis;
    }

    public void setCan_pis(int can_pis) {
        this.can_pis = can_pis;
    }

    public boolean isAntisis() {
        return antisis;
    }

    public void setAntisis(boolean antisis) {
        this.antisis = antisis;
    }

    public String getTipo_uso() {
        return tipo_uso;
    }

    public void setTipo_uso(String tipo_uso) {
        this.tipo_uso = tipo_uso;
    }
    
    
    
}
