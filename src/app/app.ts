
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  nombre: string;
  descripcion: string;
  tipo: 'Trabajo' | 'Casa' | 'Negocios';
  completada: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  tareas: Tarea[] = [];
  pantalla = 'inicio';

  nombre = '';
  descripcion = '';
  tipo: Tarea['tipo'] = 'Trabajo';

  tareaSeleccionada: Tarea | null = null;

  constructor() {
    this.cargarTareas();
  }

  get pendientes(): number {
    return this.tareas.filter(t => !t.completada).length;
  }

  get completadas(): number {
    return this.tareas.filter(t => t.completada).length;
  }

  guardarTareas() {
    localStorage.setItem(
      'todo-list-tareas',
      JSON.stringify(this.tareas)
    );
  }

  cargarTareas() {
    try {
      const datos = localStorage.getItem('todo-list-tareas');
      this.tareas = datos ? JSON.parse(datos) : [];
    } catch {
      this.tareas = [];
    }
  }

  agregarTarea() {
    if (!this.nombre.trim() || !this.descripcion.trim()) {
      alert('Completa el nombre y la descripción.');
      return;
    }

    const nuevaTarea: Tarea = {
      id: Date.now(),
      nombre: this.nombre.trim(),
      descripcion: this.descripcion.trim(),
      tipo: this.tipo,
      completada: false
    };

    this.tareas.push(nuevaTarea);
    this.guardarTareas();

    this.nombre = '';
    this.descripcion = '';
    this.tipo = 'Trabajo';

    this.pantalla = 'inicio';
  }

  cambiarEstado(tarea: Tarea) {
    tarea.completada = !tarea.completada;
    this.guardarTareas();
  }

  eliminarTarea(tarea: Tarea) {
    if (confirm('¿Deseas eliminar esta tarea?')) {
      this.tareas = this.tareas.filter(t => t.id !== tarea.id);
      this.guardarTareas();
      this.tareaSeleccionada = null;
      this.pantalla = 'inicio';
    }
  }

  verDetalles(tarea: Tarea) {
    this.tareaSeleccionada = tarea;
    this.pantalla = 'detalles';
  }

  irInicio() {
    this.pantalla = 'inicio';
    this.tareaSeleccionada = null;
  }

  irAgregar() {
    this.pantalla = 'agregar';
  }
}
