import { usePathname } from "next/navigation";

const ErrorMsg = () => {
    const pathname = usePathname();
    const pathSegments = pathname?.split("/");
    console.log("pathSegments >>>:", pathSegments);

    return {
        "en": {
            "REQUIRED": "This Field is required",
            "FIRST_NAME_REQUIRED": "First Name is required",
            "LAST_NAME_REQUIRED": "Last Name is required",
            "PROJECT_REQUIRED": "Project is required",
            "EMPLOYER_REQUIRED": "Employer is required",
            "ADDRESS_REQUIRED": "Address is required",
            "DATE_REQUIRED": "Date is required",
            "SHIFT_REQUIRED": "Shift is required",
            "IN_CREW_REQUIRED": "Crew count is required",
            "ATTENDING_REQUIRED": "Attendance count is required",
            "SIGNATURE_REQUIRED": "Signature is required",
            "ADD_PHOTO_VALID": "Please Enter Valid Photo",
            "VALID_STR": "Please Enter Valid Text",
            "VALID_EMAIL": "Please enter a valid email address",
            "MIN_PASSWORD": "Password must be 6 Characters long",
            "VALID_COUNT": "Please Enter Valid Count",
            "VALID_URL": "Please Enter valid URL",
            "VALID_IMG": "Please Enter Valid Image Type",
            "VALID_MOBILE": "Invalid mobile number",
            "ADDITIONAL_NOTES_REQUIRED": "Additional Notes are required"
        },
        "es": {
            "REQUIRED": "Este campo es obligatorio",
            "FIRST_NAME_REQUIRED": "Se requiere el nombre",
            "LAST_NAME_REQUIRED": "Se requiere el apellido",
            "PROJECT_REQUIRED": "Se requiere el proyecto",
            "EMPLOYER_REQUIRED": "Se requiere el empleador",
            "ADDRESS_REQUIRED": "Se requiere la dirección",
            "DATE_REQUIRED": "Se requiere la fecha",
            "SHIFT_REQUIRED": "Se requiere el turno",
            "IN_CREW_REQUIRED": "Se requiere el número de tripulación",
            "ATTENDING_REQUIRED": "Se requiere el número de asistentes",
            "SIGNATURE_REQUIRED": "Se requiere la firma",
            "ADD_PHOTO_VALID": "Por favor, introduzca una foto válida",
            "VALID_STR": "Por favor, introduzca un texto válido",
            "VALID_EMAIL": "Por favor, introduzca una dirección de correo válida",
            "MIN_PASSWORD": "La contraseña debe tener 6 caracteres",
            "VALID_COUNT": "Por favor, introduzca una cantidad válida",
            "VALID_URL": "Por favor, introduzca una URL válida",
            "VALID_IMG": "Por favor, introduzca un tipo de imagen válida",
            "VALID_MOBILE": "Número de móvil no válido",
            "ADDITIONAL_NOTES_REQUIRED": "Se requieren notas adicionales"
        },
        "fr": {
            "REQUIRED": "Ce champ est requis",
            "FIRST_NAME_REQUIRED": "Le prénom est requis",
            "LAST_NAME_REQUIRED": "Le nom de famille est requis",
            "PROJECT_REQUIRED": "Le projet est requis",
            "EMPLOYER_REQUIRED": "L'employeur est requis",
            "ADDRESS_REQUIRED": "L'adresse est requise",
            "DATE_REQUIRED": "La date est requise",
            "SHIFT_REQUIRED": "Le quart est requis",
            "IN_CREW_REQUIRED": "Le nombre d'équipage est requis",
            "ATTENDING_REQUIRED": "Le nombre de participants est requis",
            "SIGNATURE_REQUIRED": "La signature est requise",
            "ADD_PHOTO_VALID": "Veuillez entrer une photo valide",
            "VALID_STR": "Veuillez entrer un texte valide",
            "VALID_EMAIL": "Veuillez entrer une adresse e-mail valide",
            "MIN_PASSWORD": "Le mot de passe doit comporter 6 caractères",
            "VALID_COUNT": "Veuillez entrer un nombre valide",
            "VALID_URL": "Veuillez entrer une URL valide",
            "VALID_IMG": "Veuillez entrer un type d'image valide",
            "VALID_MOBILE": "Numéro de mobile non valide",
            "ADDITIONAL_NOTES_REQUIRED": "Des notes supplémentaires sont requises"
        }
    };
};

export default ErrorMsg;
