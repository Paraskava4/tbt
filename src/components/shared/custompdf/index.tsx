// import React from "react";

// const PdfDocument = () => {
//     return (
//         <div>
//             <h1>Extra page</h1>
//             hello world
//         </div>
//     );
// };

// export default PdfDocument;

import React from "react";
import { Box, Grid, Typography, Divider } from "@mui/material";
import Image from "next/image";
import logo from "../../../assets/ToolboxTalksIconOrange.png";

const PdfDocument = () => {
    return (
        <Box sx={{ p: 3, m: 2, maxWidth: "100%", mx: "auto", border: "1px solid #ddd", borderRadius: "8px" }}>
            <Grid container spacing={1}>
                {/* Header */}
                <Grid item xs={12}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        {/* <Image src={logo} alt="logo" style={{ height: "50px", width: "50px" }} /> */}
                        <Typography variant="h1" sx={{ color: "#e37b31", fontSize: "40px", fontWeight: 700 }}>
                            TOOLBOX TALKS
                        </Typography>
                        <Typography sx={{ textAlign: "left", color: "black", fontSize: "15px" }}>
                            <i> This was report generated from the Toolbox Talks app.</i>
                            <br />
                            <i> Download the app and discover dozens of toolbox talks at </i>{" "}
                            <Typography style={{ fontWeight: 600 }}>toolboxtalks.info</Typography>
                        </Typography>
                    </Box>
                    <Divider sx={{ my: 2 }} />
                </Grid>

                {/* Meeting Information */}
                <Grid item xs={12} sm={6}>
                    <Typography variant="h1" sx={{ fontWeight: 800, mb: 1, fontSize: "30px" }}>
                        MEETING INFORMATION
                    </Typography>
                    {["Toolbox Talk :", "Date :", "Shift :", "# in Crew :", "# Attending :"].map((field, index) => (
                        <Typography key={index} sx={{ mb: 1, fontWeight: 800 }}>
                            {field} ____________________________
                        </Typography>
                    ))}
                </Grid>

                {/* Meeting Leader Information */}
                <Grid item xs={12} sm={6}>
                    <Typography variant="h1" sx={{ mb: 1, fontSize: "30px" }}>
                        MEETING LEADER INFORMATION
                    </Typography>
                    {["Project :", "Employer :", "Address :", "First Name :", "Last Name :"].map((field, index) => (
                        <Typography key={index} sx={{ mb: 1, fontWeight: 800 }}>
                            {field} ____________________________
                        </Typography>
                    ))}
                </Grid>

                {/* Trainee Information */}
                <Grid item xs={12} mt={2}>
                    <Typography variant="h1" sx={{ m: 0, fontSize: "30px" }}>
                        TRAINEE INFORMATION
                    </Typography>
                </Grid>

                {[...Array(4)].map((_, rowIndex) => (
                    <Grid container item xs={12} key={rowIndex}>
                        {[...Array(2)].map((_, colIndex) => (
                            <Grid item xs={12} sm={6} key={colIndex}>
                                {/* Conditionally render the Divider */}
                                {rowIndex > 0 && <Divider sx={{ my: 1, width: "94%", backgroundColor: "black" }} />}
                                {["First Name :", "Last Name :", "Company :", "Signature :"].map((field, fieldIndex) => (
                                    <Typography key={fieldIndex} sx={{ mb: 1, fontWeight: 800 }}>
                                        {field} ____________________________
                                    </Typography>
                                ))}
                            </Grid>
                        ))}
                    </Grid>
                ))}

                {/* Footer */}
                <Grid item xs={12}>
                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Typography sx={{ fontWeight: 800 }}>Toolbox Talk :</Typography>
                        <Typography sx={{ fontWeight: 800, width: "48%" }}>Date :</Typography>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default PdfDocument;
