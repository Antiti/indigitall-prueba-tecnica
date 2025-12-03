/**
 * Clase base "abstracta" para scripts que se ejecutan con dispatch
 * 
 * Todos los scripts deben extender esta clase e implementar el método run()
 */
class Automatism {
  constructor(args) {
    if (new.target === Automatism) {
      throw new TypeError('No se pueden construir instancias de Automatism directamente');
    }

    if (this.run === undefined) {
      throw new TypeError('Debe implementar el método run()');
    }

    // Parsear argumentos JSON
    try {
      this.args = JSON.parse(args);
    } catch (error) {
      this.args = {};
    }
  }

  /**
   * Método que debe ser implementado por las clases hijas
   * Este método contiene la lógica principal del script
   */
  async run() {
    throw new Error('El método run() debe ser implementado');
  }
}

export default Automatism;
