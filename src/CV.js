import React from 'react';
import './CV.css';

function CV() {
  return (
    <div className="cv-container">
      <div className="cv-content">
        {/* Header */}
        <header className="cv-header">
          <h1>DELMI BATÉN</h1>
          <p className="cv-title">Ingeniería en Ciencias y Sistemas</p>
        </header>

        {/* Datos de Contacto */}
        <section className="cv-section">
          <h2>DATOS DE CONTACTO</h2>
          <p>Teléfono: 4634-2569</p>
          <p>Correo: delmibm7@gmail.com</p>
          <p>Dirección: Zona 10, Quetzaltenango</p>
        </section>

        {/* Perfil Profesional */}
        <section className="cv-section">
          <h2>PERFIL PROFESIONAL</h2>
          <p>
            Estudiante de segundo año de Ingeniería en Ciencias y Sistemas con experiencia práctica 
            en procesos de producción industrial, específicamente en la industria del calzado. 
            Profesional responsable y proactivo con habilidades en control de calidad, acabados, 
            marcaje y gestión de inventarios. Formación técnica en dibujo técnico, modelado digital 
            con AutoCAD y Revit, y programación en JavaScript. Capacidad demostrada para trabajar 
            en equipo, adaptarse rápidamente a nuevos procesos y proponer soluciones prácticas. 
            Orientado al aprendizaje continuo y comprometido con la excelencia en entornos técnicos 
            y productivos.
          </p>
        </section>

        {/* Experiencia Profesional */}
        <section className="cv-section">
          <h2>EXPERIENCIA PROFESIONAL</h2>
          
          <div className="cv-job">
            <h3>Operario de Acabados, Marcaje y Empaque</h3>
            <p className="cv-company">Industria del Calzado – Empresa Privada</p>
            <p className="cv-dates">2024 – 2025</p>
            <ul>
              <li>Eliminación de exceso de pegamento y limpieza de calzado para garantizar acabados de alta calidad</li>
              <li>Planchado y aplicación de logos mediante técnica serigráfica en productos terminados</li>
              <li>Verificación y control de calidad de piezas antes del proceso de ensamble</li>
              <li>Empaque de productos según estándares establecidos y especificaciones técnicas</li>
              <li>Control y gestión de inventarios de materiales y productos terminados</li>
              <li>Apoyo en procesos administrativos y organización de reuniones operativas</li>
            </ul>
          </div>

          <div className="cv-job">
            <h3>Representante Comunitario y Voluntario</h3>
            <p className="cv-company">Proyecto Comunitario: Parque Infantil</p>
            <p className="cv-dates">2022 – 2023</p>
            <ul>
              <li>Coordinación y gestión del proyecto con la comunidad local</li>
              <li>Gestión de comunicación efectiva con vecinos y organizaciones participantes</li>
              <li>Participación en capacitaciones de liderazgo y organización comunitaria</li>
            </ul>
          </div>
        </section>

        {/* Educación */}
        <section className="cv-section">
          <h2>EDUCACIÓN</h2>
          
          <div className="cv-education">
            <h3>Ingeniería en Ciencias y Sistemas</h3>
            <p className="cv-institution">Centro Universitario de Occidente – CUNOC</p>
            <p className="cv-dates">2024 – Actualidad</p>
          </div>

          <div className="cv-education">
            <h3>Bachiller en Dibujo Técnico y Construcción</h3>
            <p className="cv-dates">2021 – 2022</p>
          </div>
        </section>

        {/* Cursos y Capacitaciones */}
        <section className="cv-section">
          <h2>CURSOS Y CAPACITACIONES</h2>
          <ul>
            <li>Elaboración de Maquetas Digitales en AutoCAD y Revit – INTECAP</li>
            <li>Programador Junior en JavaScript – FUNDAP (Beca)</li>
            <li>Ayudante de Carpintería – INEWOL</li>
          </ul>
        </section>

        {/* Habilidades */}
        <section className="cv-section">
          <h2>HABILIDADES</h2>
          
          <div className="cv-skills-category">
            <h3>Habilidades Técnicas</h3>
            <ul>
              <li>Dibujo técnico y diseño asistido por computadora</li>
              <li>AutoCAD y Revit para modelado digital</li>
              <li>Programación básica en JavaScript</li>
              <li>Control de calidad y procesos de producción</li>
              <li>Serigrafía y acabados de calzado</li>
              <li>Manejo de inventarios y materiales</li>
            </ul>
          </div>

          <div className="cv-skills-category">
            <h3>Habilidades Blandas</h3>
            <ul>
              <li>Atención al detalle y precisión</li>
              <li>Trabajo en equipo y colaboración</li>
              <li>Adaptabilidad y aprendizaje rápido</li>
              <li>Proactividad y responsabilidad</li>
              <li>Comunicación efectiva</li>
              <li>Liderazgo comunitario</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CV;
