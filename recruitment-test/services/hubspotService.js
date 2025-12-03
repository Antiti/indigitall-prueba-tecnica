/**
 * Servicio de integración con Hubspot API
 * 
 * TAREA: Investigar cómo hacer un upsert (crear o actualizar) de contactos en Hubspot
 * usando el email como identificador único.
 * 
 * Recursos:
 * - Documentación de Hubspot: https://developers.hubspot.com/docs/api/crm/contacts
 * - Buscar: "create or update contact", "upsert contact"
 * 
 * Debes investigar:
 * 1. ¿Qué endpoint de la API usar?
 * 2. ¿Qué método HTTP se necesita? (GET, POST, PATCH, PUT)
 * 3. ¿Qué headers son necesarios?
 * 4. ¿Cómo estructurar el body de la petición?
 * 5. ¿Cómo indicar que el email es el identificador único?
 * 6. ¿Qué propiedades enviar? (firstname, lastname, email, phone)
 */

/**
 * Crea o actualiza un contacto en Hubspot
 * Usa el email como identificador único (upsert)
 * 
 * @param {Object} contactData - { firstName, lastName, email, phone }
 * @returns {Object} respuesta de la API de Hubspot
 */
export async function upsertContact(contactData) {
  const { firstName, lastName, email, phone } = contactData;
  
  throw new Error('upsertContact no implementado. Debes investigar la API de Hubspot.');
}
