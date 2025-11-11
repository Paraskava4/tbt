import { format } from "date-fns";
import { parse } from "date-fns";

export const DateFormatter = (dateString: string) => {
    // Check if dateString is a valid string
    if (typeof dateString !== "string" || !dateString.match(/^\d{2}\/\d{2}\/\d{4}$/)) {
        // Return a default date or handle the case accordingly
        return dateString;
    }

    // Parse the dateString to a Date object
    const parsedDate = parse(dateString, "dd/MM/yyyy", new Date());

    // Format the parsed date to the desired format
    const formattedDate = format(parsedDate, "EEE MMM dd yyyy HH:mm:ss 'GMT'xxx (zzzz)");

    return formattedDate;
};

export const DateFormatterOpp = (dateString: string) => {
    // Check if dateString is a valid string
    if (!dateString || typeof dateString !== "string" || isNaN(Date.parse(dateString))) {
        // Return an empty string or any default value you prefer
        return "-";
    }

    // Parse the dateString to a Date object
    const dateObject = new Date(dateString);

    // Check if the dateObject is a valid Date
    if (isNaN(dateObject.getTime())) {
        // Return an empty string or any default value you prefer
        return "-";
    }

    // Parse the dateString to a Date object
    const formattedDate = format(dateObject, "dd/MM/yyyy");

    // Format the parsed date to the desired format

    return formattedDate;
};

export const parseDateManually = (dateString: string) => {
    const [day, month, year] = dateString?.split("/");
    return new Date(`${year}-${month}-${day}`);
};