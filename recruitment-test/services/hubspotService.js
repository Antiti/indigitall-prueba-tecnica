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
 * Servicio para la integración con la API de Hubspot CRM.
 */

/**
 * Crea o actualiza un contacto en Hubspot (upsert).
 * Usa el email como identificador único.
 * @param {Object} contactData - Datos del contacto: { firstName, lastName, email, phone }.
 * @returns {Object} Respuesta de la API de Hubspot
 */
export async function upsertContact(contactData) {
    const { firstName, lastName, email, phone } = contactData;
    
    // Estructura del body para la API de Hubspot
    const body = {
        properties: {
            firstname: firstName,
            lastname: lastName,
            email: email, // El email es clave para la identificación única
            phone: phone
        }
    };

    // Endpoint: PATCH /crm/v3/objects/contacts/{email}?idProperty=email
    // Esto realiza un upsert (crear si no existe, actualizar si existe).
    const endpoint = `https://api.hubapi.com/crm/v3/objects/contacts/${email}?idProperty=email`;

    try {
        const response = await fetch(endpoint, {
            method: 'PATCH', 
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${HUBSPOT_API_KEY}` // Usa tu clave real
            },
            body: JSON.stringify(body)
        });

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            const errorText = await response.text();
            throw new Error(`HubSpot API Error ${response.status}: ${errorText}`);
        }
    } catch (error) {
        throw error;
    }
}