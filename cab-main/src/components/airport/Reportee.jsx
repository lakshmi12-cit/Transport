import React, { useState } from "react";
import {
  Box,
  Button,
  InputBase,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import calendarIcon from "../../assets/Calendar2.svg";
import clockIcon from "../../assets/clock.svg";
import pdfIcon from "../../assets/pdf-icon.svg";
import deleteIcon from "../../assets/delete.svg";
import noteIcon from "../../assets/note.svg";
import "../../styles/airport/Reportee.css";

const mainAreaList = [
  { value: "A Narayanapura", label: "A Narayanapura" },
  { value: "Banaswadi", label: "Banaswadi" },
  { value: "KR Puram", label: "KR Puram" },
];

export default function AirportReportee() {
  // Form states
  const [transportType, setTransportType] = useState("to");
  const [departureDate, setDepartureDate] = useState(new Date("2025-06-06"));
  const [departureTime, setDepartureTime] = useState(new Date("2025-06-06T12:00:00"));
  const [flightNumber, setFlightNumber] = useState("QR673");
  const [cabRequiredDate, setCabRequiredDate] = useState(new Date("2025-06-06"));
  const [cabRequiredTime, setCabRequiredTime] = useState(new Date("2025-06-06T12:00:00"));

  // Arrival states for "Both"
  const [arrivalDate, setArrivalDate] = useState(new Date("2025-06-06"));
  const [arrivalTime, setArrivalTime] = useState(new Date("2025-06-06T12:00:00"));
  const [arrivalFlightNumber, setArrivalFlightNumber] = useState("QR673");
  
  const [pickupAddress, setPickupAddress] = useState("A Narayanapura");
  const [mainArea, setMainArea] = useState("A Narayanapura");
  const [landmark, setLandmark] = useState("A Narayanapura");
  
  // Drop address states for "Both"
  const [dropAddress, setDropAddress] = useState("A Narayanapura");
  const [dropMainArea, setDropMainArea] = useState("A Narayanapura");
  const [dropLandmark, setDropLandmark] = useState("A Narayanapura");
  
  const [extensionNo, setExtensionNo] = useState("2-03-719");
  const [mobileNo, setMobileNo] = useState("+91 7550142047");
  const [emergencyNo, setEmergencyNo] = useState("+91 7550142047");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [departureTicket, setDepartureTicket] = useState({
    name: "Departure flight ticket.pdf",
    date: "11 Sep, 2023",
    time: "12:24pm",
    size: "1.5MB",
  });

  const [arrivalTicket, setArrivalTicket] = useState({
    name: "Arrival flight ticket.pdf",
    date: "11 Sep, 2023",
    time: "12:24pm",
    size: "1.3MB",
  });

  // File handlers
  const handleDepartureTicketUpload = () => {};
  const removeDepartureTicket = () => setDepartureTicket(null);
  const removeArrivalTicket = () => setArrivalTicket(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSnackbarOpen(true);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box className="airport-reportee-container">
        {/* Note Pin - Top Right */}
        <Box className="reportee-note-pin">
          <img src={noteIcon} alt="Note" className="reportee-note-pin-icon" />
        </Box>
        
        <form onSubmit={handleSubmit}>
          {/* Cab Type */}
          <Box className="airport-form-section">
            <div className="airport-section-label">Cab Type</div>
            <div className="airport-cab-type">
              <Radio checked size="small" />
              <span className="airport-cab-type-text">Airport Transfer (For Official Biz Trip only)</span>
            </div>
          </Box>

          {/* Transport Type */}
          <Box className="airport-form-section">
            <div className="airport-section-label">Transport Type</div>
            <RadioGroup
              row
              value={transportType}
              onChange={(e) => setTransportType(e.target.value)}
              className="airport-transport-radio-group"
            >
              <FormControlLabel value="to" control={<Radio size="small" />} label="To Bengaluru Airport" />
              <FormControlLabel value="from" control={<Radio size="small" />} label="From Bengaluru Airport" />
              <FormControlLabel value="both" control={<Radio size="small" />} label="Both" />
            </RadioGroup>
          </Box>

          {/* Flight Details */}
          <Box className="airport-form-section">
            <div className="airport-section-label">Flight Details</div>
            
            {/* Upload Ticket - Conditional rendering */}
            <Box className="airport-upload-section">
              <div className="airport-input-label">Upload Ticket</div>
              {transportType === "both" ? (
                // Show both tickets side by side for "Both"
                <Box className="airport-upload-both-container">
                  {departureTicket && (
                    <Box className="airport-ticket-chip">
                      <Box className="airport-pdf-badge">PDF</Box>
                      <Box className="airport-ticket-info">
                        <div className="airport-ticket-name">{departureTicket.name}</div>
                        <div className="airport-ticket-meta">
                          {departureTicket.date} • {departureTicket.time} • {departureTicket.size}
                        </div>
                      </Box>
                      <IconButton size="small" className="airport-delete-btn" onClick={removeDepartureTicket}>
                        <img src={deleteIcon} alt="Remove" />
                      </IconButton>
                    </Box>
                  )}
                  {arrivalTicket && (
                    <Box className="airport-ticket-chip">
                      <Box className="airport-pdf-badge">PDF</Box>
                      <Box className="airport-ticket-info">
                        <div className="airport-ticket-name">{arrivalTicket.name}</div>
                        <div className="airport-ticket-meta">
                          {arrivalTicket.date} • {arrivalTicket.time} • {arrivalTicket.size}
                        </div>
                      </Box>
                      <IconButton size="small" className="airport-delete-btn" onClick={removeArrivalTicket}>
                        <img src={deleteIcon} alt="Remove" />
                      </IconButton>
                    </Box>
                  )}
                </Box>
              ) : transportType === "from" ? (
                // Show Arrival Ticket for "From Bengaluru Airport"
                arrivalTicket && (
                  <Box className="airport-ticket-chip">
                    <Box className="airport-pdf-badge">PDF</Box>
                    <Box className="airport-ticket-info">
                      <div className="airport-ticket-name">{arrivalTicket.name}</div>
                      <div className="airport-ticket-meta">
                        {arrivalTicket.date} • {arrivalTicket.time} • {arrivalTicket.size}
                      </div>
                    </Box>
                    <IconButton size="small" className="airport-delete-btn" onClick={removeArrivalTicket}>
                      <img src={deleteIcon} alt="Remove" />
                    </IconButton>
                  </Box>
                )
              ) : (
                // Show Departure Ticket for "To Bengaluru Airport"
                departureTicket && (
                  <Box className="airport-ticket-chip">
                    <Box className="airport-pdf-badge">PDF</Box>
                    <Box className="airport-ticket-info">
                      <div className="airport-ticket-name">{departureTicket.name}</div>
                      <div className="airport-ticket-meta">
                        {departureTicket.date} • {departureTicket.time} • {departureTicket.size}
                      </div>
                    </Box>
                    <IconButton size="small" className="airport-delete-btn" onClick={removeDepartureTicket}>
                      <img src={deleteIcon} alt="Remove" />
                    </IconButton>
                  </Box>
                )
              )}
            </Box>

            {/* Conditional rendering based on transport type */}
            {transportType === "both" ? (
              // Both - Show departure and arrival sections without labels
              <>
                {/* Departure Fields */}
                <Box className="airport-flight-details-row">
                  <Box className="airport-form-col">
                    <div className="airport-input-label">Flight Departure Time</div>
                    <Box className="airport-datetime-container">
                      <DatePicker
                        value={departureDate}
                        onChange={setDepartureDate}
                        format="dd-MMM-yyyy"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "airport-date-input",
                            InputProps: {
                              endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                            },
                          },
                        }}
                      />
                      <TimePicker
                        value={departureTime}
                        onChange={setDepartureTime}
                        format="hh:mm aa"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "airport-time-input",
                            InputProps: {
                              endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">Flight Number</div>
                    <InputBase className="airport-input-base" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} />
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">Cab Required time for Pick up Address</div>
                    <Box className="airport-datetime-container">
                      <DatePicker
                        value={cabRequiredDate}
                        onChange={setCabRequiredDate}
                        format="dd-MMM-yyyy"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "airport-date-input",
                            InputProps: {
                              endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                            },
                          },
                        }}
                      />
                      <TimePicker
                        value={cabRequiredTime}
                        onChange={setCabRequiredTime}
                        format="hh:mm aa"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "airport-time-input",
                            InputProps: {
                              endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                </Box>

                {/* Pickup Address Row */}
                <Box className="airport-booking-row">
                  <Box className="airport-form-col">
                    <div className="airport-input-label">
                      Pickup Address <span className="airport-required">*</span>
                    </div>
                    <InputBase className="airport-input-base" value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} />
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">
                      Main/ Closest Area <span className="airport-required">*</span>
                    </div>
                    <Select
                      fullWidth
                      value={mainArea}
                      onChange={(e) => setMainArea(e.target.value)}
                      className="airport-select"
                    >
                      {mainAreaList.map((area) => (
                        <MenuItem key={area.value} value={area.value}>
                          {area.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">
                      Landmark/ Locality <span className="airport-required">*</span>
                    </div>
                    <InputBase className="airport-input-base" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                  </Box>
                </Box>

                {/* Arrival Fields */}
                <Box className="airport-flight-details-row-from">
                  <Box className="airport-form-col">
                    <div className="airport-input-label">Flight Arrival Time</div>
                    <Box className="airport-datetime-container">
                      <DatePicker
                        value={arrivalDate}
                        onChange={setArrivalDate}
                        format="dd-MMM-yyyy"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "airport-date-input",
                            InputProps: {
                              endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                            },
                          },
                        }}
                      />
                      <TimePicker
                        value={arrivalTime}
                        onChange={setArrivalTime}
                        format="hh:mm aa"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "airport-time-input",
                            InputProps: {
                              endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">Flight Number</div>
                    <InputBase className="airport-input-base" value={arrivalFlightNumber} onChange={(e) => setArrivalFlightNumber(e.target.value)} />
                  </Box>
                </Box>

                {/* Drop Address Row */}
                <Box className="airport-booking-row">
                  <Box className="airport-form-col">
                    <div className="airport-input-label">
                      Drop Address <span className="airport-required">*</span>
                    </div>
                    <InputBase className="airport-input-base" value={dropAddress} onChange={(e) => setDropAddress(e.target.value)} />
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">
                      Main/ Closest Area <span className="airport-required">*</span>
                    </div>
                    <Select
                      fullWidth
                      value={dropMainArea}
                      onChange={(e) => setDropMainArea(e.target.value)}
                      className="airport-select"
                    >
                      {mainAreaList.map((area) => (
                        <MenuItem key={area.value} value={area.value}>
                          {area.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                  <Box className="airport-form-col">
                    <div className="airport-input-label">
                      Landmark/ Locality <span className="airport-required">*</span>
                    </div>
                    <InputBase className="airport-input-base" value={dropLandmark} onChange={(e) => setDropLandmark(e.target.value)} />
                  </Box>
                </Box>
              </>
            ) : transportType === "from" ? (
              // From Bengaluru Airport - Show only Flight Arrival Time and Flight Number
              <Box className="airport-flight-details-row-from">
                <Box className="airport-form-col">
                  <div className="airport-input-label">Flight Arrival Time</div>
                  <Box className="airport-datetime-container">
                    <DatePicker
                      value={departureDate}
                      onChange={setDepartureDate}
                      format="dd-MMM-yyyy"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "airport-date-input",
                          InputProps: {
                            endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                          },
                        },
                      }}
                    />
                    <TimePicker
                      value={departureTime}
                      onChange={setDepartureTime}
                      format="hh:mm aa"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "airport-time-input",
                          InputProps: {
                            endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                          },
                        },
                      }}
                    />
                  </Box>
                </Box>
                <Box className="airport-form-col">
                  <div className="airport-input-label">Flight Number</div>
                  <InputBase className="airport-input-base" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} />
                </Box>
              </Box>
            ) : (
              // To Bengaluru Airport - Show all three fields
              <Box className="airport-flight-details-row">
                <Box className="airport-form-col">
                  <div className="airport-input-label">Departure Time</div>
                  <Box className="airport-datetime-container">
                    <DatePicker
                      value={departureDate}
                      onChange={setDepartureDate}
                      format="dd-MMM-yyyy"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "airport-date-input",
                          InputProps: {
                            endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                          },
                        },
                      }}
                    />
                    <TimePicker
                      value={departureTime}
                      onChange={setDepartureTime}
                      format="hh:mm aa"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "airport-time-input",
                          InputProps: {
                            endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                          },
                        },
                      }}
                    />
                  </Box>
                </Box>
                <Box className="airport-form-col">
                  <div className="airport-input-label">Flight Number</div>
                  <InputBase className="airport-input-base" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} />
                </Box>
                <Box className="airport-form-col">
                  <div className="airport-input-label">Cab Required Time From Pick up Address</div>
                  <Box className="airport-datetime-container">
                    <DatePicker
                      value={cabRequiredDate}
                      onChange={setCabRequiredDate}
                      format="dd-MMM-yyyy"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "airport-date-input",
                          InputProps: {
                            endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                          },
                        },
                      }}
                    />
                    <TimePicker
                      value={cabRequiredTime}
                      onChange={setCabRequiredTime}
                      format="hh:mm aa"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "airport-time-input",
                          InputProps: {
                            endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                          },
                        },
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            )}
          </Box>

          {/* Cab Booking Details - Only show for single direction trips */}
          {transportType !== "both" && (
            <Box className="airport-form-section">
              <div className="airport-section-label">Cab Booking Details</div>
              <Box className="airport-booking-row">
                <Box className="airport-form-col">
                  <div className="airport-input-label">
                    {transportType === "from" ? "Drop Address" : "Pickup Address"} <span className="airport-required">*</span>
                  </div>
                  <InputBase className="airport-input-base" value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} />
                </Box>
                <Box className="airport-form-col">
                  <div className="airport-input-label">
                    Main/ Closest Area <span className="airport-required">*</span>
                  </div>
                  <Select
                    fullWidth
                    value={mainArea}
                    onChange={(e) => setMainArea(e.target.value)}
                    className="airport-select"
                  >
                    {mainAreaList.map((area) => (
                      <MenuItem key={area.value} value={area.value}>
                        {area.label}
                    </MenuItem>
                    ))}
                  </Select>
                </Box>
                <Box className="airport-form-col">
                  <div className="airport-input-label">
                    Landmark/ Locality <span className="airport-required">*</span>
                  </div>
                  <InputBase className="airport-input-base" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                </Box>
              </Box>
            </Box>
          )}

          {/* Contact Details */}
          <Box className="airport-form-section">
            <div className="airport-section-label">Contact Details</div>
            <Box className="airport-contact-row">
              <Box className="airport-form-col">
                <div className="airport-input-label">
                  Extension No <span className="airport-required">*</span>
                </div>
                <InputBase className="airport-input-base" value={extensionNo} onChange={(e) => setExtensionNo(e.target.value)} />
              </Box>
              <Box className="airport-form-col">
                <div className="airport-input-label">
                  Mobile No <span className="airport-required">*</span>
                </div>
                <InputBase className="airport-input-base" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} />
                <div className="airport-mobile-note">
                  <Checkbox checked size="small" className="airport-checkbox" />
                  <span className="airport-note-text">
                    We found this Mobile Number is different from Discover. Do you want to Update in Discover?
                  </span>
                </div>
              </Box>
              <Box className="airport-form-col">
                <div className="airport-input-label">
                  Emergency Contact No <span className="airport-required">*</span>
                </div>
                <InputBase className="airport-input-base" value={emergencyNo} onChange={(e) => setEmergencyNo(e.target.value)} />
              </Box>
            </Box>
          </Box>

          {/* Submit Buttons */}
         
        </form>

        <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
          <Alert onClose={() => setSnackbarOpen(false)} severity="success">
            Form submitted successfully!
          </Alert>
        </Snackbar>
      </Box>
    </LocalizationProvider>
  );
}