
import createMulter from "../config/produto.multer.js";

export const uploadDocument = createMulter({
    folder: 'documents',
    allowedTypes:[
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocess.ingml.document'
    ],

    fileSize: 10 * 1024 * 1024

}).single('doc');