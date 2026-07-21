export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "en-su-punto",
    nombre: "En su Punto",
    items: [
      {
        nombre: "Ceviche en su Punto",
        descripcion: "Plato de la casa.",
        precio: "S/. 20.00",
        imagen: ""
      },
      {
        nombre: "Ceviche clásico",
        descripcion: "Ceviche tradicional peruano.",
        precio: "S/. 17.00",
        imagen: ""
      },
      {
        nombre: "Ceviche mixto",
        descripcion: "Mezcla de pescados y mariscos frescos.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Leche de tigre",
        descripcion: "Jugo concentrado de ceviche con trozos de pescado.",
        precio: "S/. 16.00",
        imagen: ""
      },
      {
        nombre: "Paco frito",
        descripcion: "Pescado paco frito y crujiente.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Chilcano de paco",
        descripcion: "Sustancioso caldo de pescado paco.",
        precio: "S/. 12.00",
        imagen: ""
      },
      {
        nombre: "Sudado de paco",
        descripcion: "Guiso de pescado paco con tomates y cebolla.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Parihuela en su Punto",
        descripcion: "Sopa concentrada de pescados y mariscos de la casa.",
        precio: "S/. 35.00",
        imagen: ""
      },
      {
        nombre: "Chupe de camarones",
        descripcion: "Sopa tradicional espesa con camarones.",
        precio: "S/. 35.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de pescado",
        descripcion: "Trozos de pescado empanizados y fritos.",
        precio: "S/. 20.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de pota",
        descripcion: "Trozos de pota empanizados y fritos.",
        precio: "S/. 20.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón mixto",
        descripcion: "Trozos de pescado y mariscos fritos.",
        precio: "S/. 28.00",
        imagen: ""
      },
      {
        nombre: "Jalea mixta en su Punto",
        descripcion: "Fritura mixta de mariscos y pescado cubierta con sarsa criolla.",
        precio: "S/. 30.00",
        imagen: ""
      },
      {
        nombre: "Arroz con marisco",
        descripcion: "Arroz graneado y sazonado con mixtura de mariscos.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Arroz chaufa de marisco",
        descripcion: "Arroz frito al estilo oriental con mariscos.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Arroz chaufa de pescado",
        descripcion: "Arroz frito al estilo oriental con trozos de pescado.",
        precio: "S/. 25.00",
        imagen: ""
      }
    ]
  },
  {
    id: "combinado-marino",
    nombre: "Combinado Marino",
    items: [
      {
        nombre: "Ceviche + chicharron de pescado",
        descripcion: "Doble porción clásica marina.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Ceviche + chicharron de pota",
        descripcion: "Doble porción clásica marina con pota.",
        precio: "S/. 25.00",
        imagen: ""
      }
    ]
  },
  {
    id: "duo-marino",
    nombre: "Duo Marino",
    items: [
      {
        nombre: "Ceviche de pescado + arroz con mariscos",
        descripcion: "La combinación perfecta peruana.",
        precio: "S/. 30.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de pescado + chaufa de mariscos",
        descripcion: "Fusión de sabores marinos y orientales.",
        precio: "S/. 30.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de pescado + chaufa de pescado",
        descripcion: "Dúo fresco y salteado con pescado.",
        precio: "S/. 30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "trio-marino",
    nombre: "Trio Marino",
    items: [
      {
        nombre: "Ceviche + chicharrón de pescado + Arroz con mariscos",
        descripcion: "Trío con las estrellas de la cevichería.",
        precio: "S/. 35.00",
        imagen: ""
      },
      {
        nombre: "Ceviche + Chicharrón de pescado + Chaufa de mariscos",
        descripcion: "Trío abundante con toque oriental.",
        precio: "S/. 35.00",
        imagen: ""
      }
    ]
  }
];
