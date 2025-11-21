import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MenuComponent } from "../../commons/menu/menu.component";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-home',
  imports: [MenuComponent, FormsModule,CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] // ← CORREGIDO
})
export class HomeComponent {

  private http = inject(HttpClient);
  items: any[] = [];

  nuevoColchon = {
    tipo: "",
    color: "",
    material: ""
  };

  editarColchon: any = null;

  constructor() {
    this.getColchon();
  }

  getColchon() {
    this.http.get("http://localhost:8082/api/colchones")
      .subscribe((data: any) => this.items = data);
  }

  crearColchon() {
    this.http.post("http://localhost:8082/api/colchones", this.nuevoColchon)
      .subscribe(() => {
        this.nuevoColchon = { tipo: "", color: "", material: "" };
        this.getColchon();
      });
  }

  eliminarColchon(id: number) {
    this.http.delete(`http://localhost:8082/api/colchones/${id}`)
      .subscribe(() => this.getColchon());
  }

  seleccionarEditar(item: any) {
    this.editarColchon = { ...item };
  }

  guardarEdicion() {
    this.http.put(
      `http://localhost:8082/api/colchones/${this.editarColchon.id}`,
      this.editarColchon
    ).subscribe(() => {
      this.editarColchon = null;
      this.getColchon();
    });
  }
}
