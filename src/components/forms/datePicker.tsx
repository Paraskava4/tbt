import * as React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFnsV3";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const CommonDatePicker = (props: any) => {
    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker value={props.value || null} {...props}  />
        </LocalizationProvider>
    );
};

export default CommonDatePicker;
