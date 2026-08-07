/**
 * H5P Semantics şemasına göre varsayılan veri nesnesi oluşturur.
 * @param {Object} field - Semantics alan tanımı
 * @returns {any} Varsayılan değer
 */
export function createDefaultValue(field) {
  if (!field) return null;

  switch (field.type) {
    case 'text':
    case 'select':
      return field.default !== undefined ? field.default : '';

    case 'boolean':
      return field.default !== undefined ? field.default : false;

    case 'number':
      return field.default !== undefined ? field.default : 0;

    case 'group': {
      const groupObj = {};
      if (field.fields && Array.isArray(field.fields)) {
        field.fields.forEach((subField) => {
          groupObj[subField.name] = createDefaultValue(subField);
        });
      }
      return groupObj;
    }

    case 'list':
      return [];

    case 'image':
    case 'file':
      return {
        path: '',
        mime: '',
        alt: '',
      };

    default:
      return null;
  }
}