import { forwardRef, memo } from "react";
import { TextField, Grid, FormControl, InputLabel, InputAdornment, IconButton, Typography, Box, TypographyProps } from "@mui/material";

import { UseFormReturn } from "react-hook-form"; // Import react-hook-form types
import { BiErrorAlt, BiLockAlt } from "react-icons/bi";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export const capitalize = (str: any) => str?.[0]?.toUpperCase() + str?.slice(1);

interface BaseInputItemProps {
    id: string;
    title: string;
    error: any;
    element: any;
    autoComplete: any;
    className: string;
    inputIcon: any;
    classNameLabel: string;
    as: string;
    rows: any;
    form: any;
    InputProps: any;
}

interface InputItemProp {
    name?: any;
    title?: string;
    form?: any; // Specify the type for the form
    element?: any;
    autoComplete?: string;
    inputIcon?: any;
    required?: boolean;
    onInput?: any;
    size?: "small" | "medium";
    as?: any;
    initialValue?: string;
    endAdornment?: any;
    multiline?: boolean;
    inputProps?: any;
    rows?: any;
    type?: any;
    placeholder?: string;
    disabled?: boolean;
}

interface ErrorMessageProps {
    error?: any;
    className?: string;
}

interface HeaderTitleProps {
    title?: string;
    variant?: any;
}

interface LabelProps {
    title?: string;
    htmlFor?: string;
    classNameLabel?: string;
    sx?: Object;
}

export const BaseInputItem = forwardRef<any, BaseInputItemProps>(
    ({ id, title, error, element, autoComplete, className, inputIcon, classNameLabel, as, rows, form, InputProps = {}, ...props }, ref) => {
        const InputElement = element || TextField;
        const isRequired = error?.type === "required";

        return (
            <Grid item xs={12}>
                <InputLabel htmlFor={id} sx={{ fontWeight: 700, fontSize: "16px", color: "black" }}>
                    {capitalize?.(title)}
                </InputLabel>
                <Box className="input">
                    <InputElement
                        variant="outlined"
                        id={id}
                        autoComplete={autoComplete}
                        sx={{ width: "100%", border: 0 }}
                        InputProps={InputProps}
                        {...props}
                        ref={ref}
                        as={as}
                        rows={rows}
                    />
                </Box>
                <Box>
                    <ErrorMessage error={error} />
                </Box>
            </Grid>
        );
    }
);
BaseInputItem.displayName = "BaseInputItem";

export const InputItem = forwardRef<any, InputItemProp>(
    (
        {
            name,
            title = capitalize(name),
            form,
            element,
            autoComplete,
            inputIcon,
            required,
            onInput,
            size,
            as,
            initialValue,
            endAdornment,
            rows,
            multiline,
            type,
            ...inputProps
        },
        ref
    ) => {
        const { errors } = form?.formState;
        const registerOpts = initialValue ? { value: initialValue } : {};
        return (
            <BaseInputItem
                type={type}
                form={form}
                id={name}
                title={title}
                size={size}
                error={errors?.[name]}
                element={element}
                onInput={onInput}
                InputProps={{ endAdornment }}
                {...inputProps}
                {...(form.register(name, registerOpts) || "")}
                as={as}
                inputIcon={inputIcon}
                multiline={multiline}
                rows={rows}
            />
        );
    }
);
InputItem.displayName = "InputItem";

export const ErrorMessage = memo(({ error, className }: ErrorMessageProps) => {
    return (
        <Typography
            component={"p"}
            variant="body2"
            color="error"
            className={`${className || ""} ${error ? "visible" : "hidden"}`}
            style={{ fontSize: "12px", fontWeight: "600" }}
        >
            {error?.message && (
                <span className="d-flex align-items-center">
                    <BiErrorAlt />
                    <span className="ms-1">{error?.message}</span>
                </span>
            )}
        </Typography>
    );
});
ErrorMessage.displayName = "ErrorMessage";

export const HeaderTitle = ({ title, variant }: HeaderTitleProps) => {
    const Header = variant || "h1";
    return (
        <Typography variant={Header as TypographyProps["variant"]} style={{ display: "block", margin: "auto 0" }}>
            {title}
        </Typography>
    );
};
HeaderTitle.displayName = "HeaderTitle";

export const Label = ({ title, htmlFor, classNameLabel, sx }: LabelProps) => {
    return (
        <InputLabel htmlFor={htmlFor} className={classNameLabel} sx={sx}>
            {capitalize?.(title)}
        </InputLabel>
    );
};
Label.displayName = "Label";
