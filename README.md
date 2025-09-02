# Solución al Desafío "Advice generator app"

Esta es una solución para el desafío [Advice generator app](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Los desafíos de Frontend Mentor te ayudan a mejorar tus habilidades de desarrollo web mediante proyectos realistas.

## Tabla de Contenidos
- [Descripción General](#descripción-general)
  - [Enlaces](#enlaces)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Características](#características)
- [Aprendizajes](#aprendizajes)
- [Autor](#autor)
- [¿Cómo Ejecutar Localmente?](#como-ejecutar-localmente)

---

## Descripción General
Aplicación web que muestra frases de consejos al azar utilizando la Advice Slip API.
Fue desarrollada con React y Tailwind CSS, siguiendo un diseño responsivo.

### Enlaces
- **URL del Sitio en Vivo**: [Ver sitio aquí](https://20-advice-generator-challenge.netlify.app/)

---

## Tecnologías Utilizadas
- React (con Vite)
- Tailwind CSS
- Advice Slip API
- Fetch API
- Arquitectura de componentes reutilizables
- Flujo de trabajo basado en **Mobile First**
- Hooks de React: `useState`
- Deploy con Netlify

---

## Características
- Diseño completamente responsive para dispositivos móviles y escritorio.
- Componentes React modulares (AdviceCard, DiceButton, Divider, Footer).
- Botón con animación de hover.
- Genera un consejo aleatorio con un solo click.

---

## Aprendizajes
En este proyecto, reforcé los siguientes conceptos:
- **Componentización en React**: Separar la interfaz en componentes reutilizables como `AdviceCard`, `DiceButton`, `Divider` y `Footer`.
- **Gestión de estado con `useState`**: Manejo del consejo y su numeración de manera dinámica.
- **Comunicación entre componentes con props**: Pasar información de forma clara y modular.
- **Estilos con Tailwind CSS**: Aplicar clases utilitarias para construir un diseño responsivo y consistente.
- **Buenas prácticas con Git**: Trabajo con ramas (`dev`, `main`) para organizar el desarrollo y realización de commits descriptivos.

### Ejemplo de Código
Aquí tienes un ejemplo de cómo modularicé un componente en React:

```jsx

import { useState } from "react";
import Divider from "../Divider/Divider";
import DiceButton from "../DiceButton/DiceButton";

export default function AdviceCard() {

  const [adviceNumber, setAdviceNumber] = useState(1);
  const [advice, setAdvice] = useState('Remember that spiders are more afraid of you, than you are of them.');

  const handleClick = async () => {
    try {
      const response = await fetch(`https://api.adviceslip.com/advice?timestamp=${new Date().getTime()}`);
      const data = await response.json();
      
      setAdviceNumber(data.slip.id);
      setAdvice(data.slip.advice);
    } catch (error) {
      console.error('Error al llamar la API', error);
    }
  };

  return (
    <article className="bg-[hsl(217,19%,24%)] w-[342px] rounded-xl px-[30px] pt-10 pb-16 mx-auto my-20 text-center relative md:w-[540px]">
      <h2 className="text-[hsl(150,100%,66%)] uppercase mb-6 font-bold tracking-[4px] text-xs">
        Advice <span>#{adviceNumber}</span>
      </h2>

      <p className="text-[hsl(193,38%,86%)] text-[23px] font-bold mb-6">
        {advice}
      </p>

      <Divider />
      <DiceButton onClick={handleClick} />

    </article>
  );
}
  
```

# Autor
- **Perfil en Frontend Mentor**: [Lenta, Maximiliano Carlos](https://www.frontendmentor.io/profile/Lenta-Maximiliano)
- **Perfil en GitHub**: [Lenta-Maximiliano](https://github.com/Lenta-Maximiliano)
- **LinkedIn**: [Lenta, Maximiliano Carlos](https://linkedin.com/in/Lenta-Maximiliano)

## Como Ejecutar Localmente

1. **Clona este repositorio:**
   ```bash
   git clone https://github.com/Lenta-Maximiliano/20-Advice-Generator-App-Challenge.git

2. **Navega a la carpeta del proyecto:**
    ```bash
    cd 20-Advice-Generator-App-Challenge

3. **Instala las dependencias:**
    ```bash
    npm install

4. **Inicia el servidor de desarrollo:**
    ```bash
    npm run dev