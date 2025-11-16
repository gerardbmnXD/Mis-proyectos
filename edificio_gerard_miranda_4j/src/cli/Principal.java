package cli;

import java.util.Scanner;
import modelo.Edificio;

public class Principal {

   
    public static void main(String[] args) {
        
        System.out.println("INICIO");
        Scanner scan = new Scanner(System.in);
        
        Edificio edif = new Edificio(1, "almarza", 10, true, "Edificio");
        
        System.out.println("id: " + edif.getId());
        System.out.println("direccion: " + edif.getDir());
        
        System.out.println("cambiar direccion");
        edif.setDir("freire #123");
        
        System.out.println("direccion: " + edif.getDir());
        
        System.out.println("FIN");
        
    }
    
}
