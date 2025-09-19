import React, { useState } from "react";
import { Box, Button, InputBase, Select, MenuItem, Snackbar, Alert, Radio, RadioGroup, FormControlLabel, Checkbox, IconButton } from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import calendarIcon from "../../assets/Calendar2.svg";
import clockIcon from "../../assets/clock.svg";
import noteIcon from "../../assets/note.svg";
import closeIcon from "../../assets/closeIcon.svg";
import attachIcon from "../../assets/attach.svg";
import uploadIcon from "../../assets/upload-cloud.svg";
import pdfIcon from "../../assets/pdf-icon.svg";
import deleteIcon from "../../assets/delete.svg";
import "../../styles/airport/Employee.css";

const mainAreaList = [
  { value: "A Narayanapura", label: "A Narayanapura" },
  { value: "Banaswadi", label: "Banaswadi" },
  { value: "KR Puram", label: "KR Puram" },
];

export default function Employee() {
  const [transportType, setTransportType] = useState("to");
  const [departureDate, setDepartureDate] = useState(new Date());
  const [departureTime, setDepartureTime] = useState(new Date());
  const [flightNumber, setFlightNumber] = useState("QR673");
  const [cabRequiredDate, setCabRequiredDate] = useState(new Date());
  const [cabRequiredTime, setCabRequiredTime] = useState(new Date());
  
  // Arrival details for "Both" transport type
  const [arrivalDate, setArrivalDate] = useState(new Date());
  const [arrivalTime, setArrivalTime] = useState(new Date());
  const [arrivalFlightNumber, setArrivalFlightNumber] = useState("QR673");
  const [dropAddress, setDropAddress] = useState("A Narayanapura");
  const [dropMainArea, setDropMainArea] = useState("A Narayanapura");
  const [dropLandmark, setDropLandmark] = useState("A Narayanapura");
  
  const [pickupAddress, setPickupAddress] = useState("A Narayanapura");
  const [mainArea, setMainArea] = useState("A Narayanapura");
  const [landmark, setLandmark] = useState("A Narayanapura");
  const [extensionNo, setExtensionNo] = useState("2-03-719");
  const [mobileNo, setMobileNo] = useState("+91 7550142047");
  const [emergencyNo, setEmergencyNo] = useState("+91 7550142047");
  const [comment, setComment] = useState("xxx-xx-xxx-xx-xxx");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [showNote, setShowNote] = useState(true);
  
  // File upload states - Initialize with sample data to match image
  const [uploadedFile, setUploadedFile] = useState(null);
  const [departureTicket, setDepartureTicket] = useState({
    name: "Departure flight ticket.pdf",
    date: "11 Sep 2023",
    size: "1.5MB"
  });
  const [arrivalTicket, setArrivalTicket] = useState({
    name: "Arrival flight ticket.pdf",
    date: "11 Sep 2023", 
    size: "1.5MB"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSnackbarOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf" && file.size <= 3 * 1024 * 1024) {
      setUploadedFile({
        name: file.name,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        size: `${(file.size / 1024 / 1024).toFixed(1)}MB`
      });
    } else {
      alert("Only PDF files up to 3MB are allowed.");
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
  };

  const handleDepartureTicketUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf" && file.size <= 3 * 1024 * 1024) {
      setDepartureTicket({
        name: file.name,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        size: `${(file.size / 1024 / 1024).toFixed(1)}MB`
      });
    } else {
      alert("Only PDF files up to 3MB are allowed.");
    }
  };

  const handleArrivalTicketUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf" && file.size <= 3 * 1024 * 1024) {
      setArrivalTicket({
        name: file.name,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        size: `${(file.size / 1024 / 1024).toFixed(1)}MB`
      });
    } else {
      alert("Only PDF files up to 3MB are allowed.");
    }
  };

  const removeDepartureTicket = () => {
    setDepartureTicket(null);
  };

  const removeArrivalTicket = () => {
    setArrivalTicket(null);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box className="airport-employee-container">
        <Box className="airport-employee-main">
          <Box className="airport-employee-left">
            {/* Cab Type Section */}
            <Box className="airport-form-section">
              <div className="airport-section-label">Cab Type</div>
              <div className="airport-cab-type">
                <Radio checked={true} size="small" />
                <span className="airport-cab-type-text">Airport Transfer (for Official Biz Trip only)</span>
              </div>
            </Box>

            {/* Transport Type Section */}
            <Box className="airport-form-section">
              <div className="airport-section-label">Transport Type</div>
              <RadioGroup row value={transportType} onChange={(e) => setTransportType(e.target.value)} className="airport-transport-radio-group">
                <FormControlLabel value="to" control={<Radio size="small" />} label="To Bengaluru Airport" />
                <FormControlLabel value="from" control={<Radio size="small" />} label="From Bengaluru Airport" />
                <FormControlLabel value="both" control={<Radio size="small" />} label="Both" />
              </RadioGroup>
            </Box>

            {/* Flight Details Section */}
            <Box className="airport-form-section">
              <div className="airport-section-label">Flight Details</div>
              
              {/* Upload Ticket Section - Single section for Both transport type */}
              {transportType === "both" && (
                <Box className="airport-upload-section">
                  <div className="airport-input-label">Upload Ticket</div>
                  <Box className="airport-upload-horizontal-container">
                    {/* Choose a File Button */}
                    <label className="airport-attach-label-horizontal">
                      <img src={uploadIcon} alt="Upload" className="airport-upload-icon" />
                      <div className="airport-attach-text">
                        <div className="airport-attach-title">Choose a File</div>
                        <div className="airport-attach-sub">PDF format • Max. 3MB</div>
                      </div>
                      <input type="file" accept=".pdf" onChange={handleDepartureTicketUpload} style={{ display: "none" }} />
                      <Button variant="outlined" size="small" className="airport-attach-btn">
                        <img src={attachIcon} alt="Attach" className="airport-attach-btn-icon" />
                        Attach
                      </Button>
                    </label>
                    
                    {/* Departure Ticket Chip */}
                    <Box className="airport-ticket-chip-horizontal">
                      <img src={pdfIcon} alt="PDF" className="airport-pdf-icon" />
                      <div className="airport-ticket-info">
                        <div className="airport-ticket-name">Departure flight ticket.pdf</div>
                        <div className="airport-ticket-meta">11 Sep 2023 • 12:24pm • 1.5MB</div>
                      </div>
                      <IconButton size="small" onClick={removeDepartureTicket} className="airport-remove-btn">
                        <img src={deleteIcon} alt="Remove" />
                      </IconButton>
                    </Box>
                    
                    {/* Arrival Ticket Chip */}
                    <Box className="airport-ticket-chip-horizontal">
                      <img src={pdfIcon} alt="PDF" className="airport-pdf-icon" />
                      <div className="airport-ticket-info">
                        <div className="airport-ticket-name">Arrival flight ticket.pdf</div>
                        <div className="airport-ticket-meta">11 Sep 2023 • 12:24pm • 1.5MB</div>
                      </div>
                      <IconButton size="small" onClick={removeArrivalTicket} className="airport-remove-btn">
                        <img src={deleteIcon} alt="Remove" />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              )}

              {/* Upload Ticket Section for single direction */}
              {transportType !== "both" && (
                <Box className="airport-upload-section">
                  <div className="airport-input-label">Upload Ticket</div>
                  <Box className="airport-upload-row">
                    {uploadedFile ? (
                      <Box className="airport-ticket-chip">
                        <img src={pdfIcon} alt="PDF" className="airport-pdf-icon" />
                        <div className="airport-ticket-info">
                          <div className="airport-ticket-name">{uploadedFile.name}</div>
                          <div className="airport-ticket-meta">{uploadedFile.date} • {uploadedFile.size}</div>
                        </div>
                        <IconButton size="small" onClick={removeFile} className="airport-remove-btn">
                          <img src={deleteIcon} alt="Remove" />
                        </IconButton>
                      </Box>
                    ) : (
                      <label className="airport-attach-label">
                        <img src={uploadIcon} alt="Upload" className="airport-upload-icon" />
                        <div className="airport-attach-text">
                          <div className="airport-attach-title">Choose a File</div>
                          <div className="airport-attach-sub">PDF format • Max. 3MB</div>
                        </div>
                        <input type="file" accept=".pdf" onChange={handleFileUpload} style={{ display: "none" }} />
                        <Button variant="outlined" size="small" className="airport-attach-btn">
                          <img src={attachIcon} alt="Attach" className="airport-attach-btn-icon" />
                          Attach
                        </Button>
                      </label>
                    )}
                  </Box>
                </Box>
              )}

              {/* Flight Fields - Conditional rendering based on transport type */}
              {transportType === "both" ? (
                // Both - Show separate Departure and Arrival sections
                <>
                  {/* Departure Details Section */}
                  <div className="airport-both-section">
                    <div className="airport-both-section-label">Departure Details</div>
                    <div className="airport-flight-details-row-both">
                      <div className="airport-flight-field">
                        <div className="airport-input-label">Flight Departure Time</div>
                        <div className="airport-datetime-container">
                          <DatePicker
                            value={departureDate}
                            onChange={setDepartureDate}
                            format="dd-MMM-yyyy"
                            slotProps={{
                              textField: {
                                variant: "outlined",
                                className: "airport-date-input-compact",
                                InputProps: {
                                  endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                                },
                              },
                            }}
                          />
                          <TimePicker
                            value={departureTime}
                            onChange={setDepartureTime}
                            format="hh:mm a"
                            slotProps={{
                              textField: {
                                variant: "outlined",
                                className: "airport-time-input-compact",
                                InputProps: {
                                  endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                                },
                              },
                            }}
                          />
                        </div>
                      </div>
                      
                      <div className="airport-flight-field">
                        <div className="airport-input-label">Flight Number</div>
                        <InputBase className="airport-input-base-compact" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} />
                      </div>
                      
                      <div className="airport-flight-field">
                        <div className="airport-input-label">Cab Required time for Pick up Address</div>
                        <div className="airport-datetime-container">
                          <DatePicker
                            value={cabRequiredDate}
                            onChange={setCabRequiredDate}
                            format="dd-MMM-yyyy"
                            slotProps={{
                              textField: {
                                variant: "outlined",
                                className: "airport-date-input-compact",
                                InputProps: {
                                  endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                                },
                              },
                            }}
                          />
                          <TimePicker
                            value={cabRequiredTime}
                            onChange={setCabRequiredTime}
                            format="hh:mm a"
                            slotProps={{
                              textField: {
                                variant: "outlined",
                                className: "airport-time-input-compact",
                                InputProps: {
                                  endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                                },
                              },
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Pickup Address for Departure */}
                    <div className="airport-booking-row">
                      <div className="airport-booking-col">
                        <div className="airport-input-label">Pickup Address <span className="airport-required">*</span></div>
                        <InputBase className="airport-input-base" value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} />
                      </div>
                      <div className="airport-booking-col">
                        <div className="airport-input-label">Main/ Closest Area <span className="airport-required">*</span></div>
                        <Select 
                          fullWidth 
                          value={mainArea} 
                          onChange={(e) => setMainArea(e.target.value)} 
                          className="airport-select"
                        >
                          {mainAreaList.map(area => (
                            <MenuItem key={area.value} value={area.value}>{area.label}</MenuItem>
                          ))}
                        </Select>
                      </div>
                      <div className="airport-booking-col">
                        <div className="airport-input-label">Landmark/ Locality <span className="airport-required">*</span></div>
                        <InputBase className="airport-input-base" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                      </div>
                    </div>
                  </div>

                  {/* Arrival Details Section */}
                  <div className="airport-both-section">
                    <div className="airport-both-section-label">Arrival Details</div>
                    <div className="airport-flight-details-row-both-arrival">
                      <div className="airport-flight-field">
                        <div className="airport-input-label">Flight Arrival Time</div>
                        <div className="airport-datetime-container">
                          <DatePicker
                            value={arrivalDate}
                            onChange={setArrivalDate}
                            format="dd-MMM-yyyy"
                            slotProps={{
                              textField: {
                                variant: "outlined",
                                className: "airport-date-input-compact",
                                InputProps: {
                                  endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                                },
                              },
                            }}
                          />
                          <TimePicker
                            value={arrivalTime}
                            onChange={setArrivalTime}
                            format="hh:mm a"
                            slotProps={{
                              textField: {
                                variant: "outlined",
                                className: "airport-time-input-compact",
                                InputProps: {
                                  endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                                },
                              },
                            }}
                          />
                        </div>
                      </div>
                      
                      <div className="airport-flight-field">
                        <div className="airport-input-label">Flight Number</div>
                        <InputBase className="airport-input-base-compact" value={arrivalFlightNumber} onChange={(e) => setArrivalFlightNumber(e.target.value)} />
                      </div>
                    </div>
                    
                    {/* Drop Address for Arrival */}
                    <div className="airport-booking-row">
                      <div className="airport-booking-col">
                        <div className="airport-input-label">Drop Address <span className="airport-required">*</span></div>
                        <InputBase className="airport-input-base" value={dropAddress} onChange={(e) => setDropAddress(e.target.value)} />
                      </div>
                      <div className="airport-booking-col">
                        <div className="airport-input-label">Main/ Closest Area <span className="airport-required">*</span></div>
                        <Select 
                          fullWidth 
                          value={dropMainArea} 
                          onChange={(e) => setDropMainArea(e.target.value)} 
                          className="airport-select"
                        >
                          {mainAreaList.map(area => (
                            <MenuItem key={area.value} value={area.value}>{area.label}</MenuItem>
                          ))}
                        </Select>
                      </div>
                      <div className="airport-booking-col">
                        <div className="airport-input-label">Landmark/ Locality <span className="airport-required">*</span></div>
                        <InputBase className="airport-input-base" value={dropLandmark} onChange={(e) => setDropLandmark(e.target.value)} />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                // Single section for "To" or "From"
                <div className="airport-flight-details-row">
                  {transportType === "from" ? (
                    // From Bengaluru Airport - Show Flight Arrival Time
                    <div className="airport-flight-field">
                      <div className="airport-input-label">Flight Arrival Time</div>
                      <div className="airport-datetime-container">
                        <DatePicker
                          value={departureDate}
                          onChange={setDepartureDate}
                          format="dd-MMM-yyyy"
                          slotProps={{
                            textField: {
                              variant: "outlined",
                              className: "airport-date-input-compact",
                              InputProps: {
                                endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                              },
                            },
                          }}
                        />
                        <TimePicker
                          value={departureTime}
                          onChange={setDepartureTime}
                          format="hh:mm a"
                          slotProps={{
                            textField: {
                              variant: "outlined",
                              className: "airport-time-input-compact",
                              InputProps: {
                                endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                              },
                            },
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    // To Bengaluru Airport - Show Departure Time
                    <div className="airport-flight-field">
                      <div className="airport-input-label">Departure Time</div>
                      <div className="airport-datetime-container">
                        <DatePicker
                          value={departureDate}
                          onChange={setDepartureDate}
                          format="dd-MMM-yyyy"
                          slotProps={{
                            textField: {
                              variant: "outlined",
                              className: "airport-date-input-compact",
                              InputProps: {
                                endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                              },
                            },
                          }}
                        />
                        <TimePicker
                          value={departureTime}
                          onChange={setDepartureTime}
                          format="hh:mm a"
                          slotProps={{
                            textField: {
                              variant: "outlined",
                              className: "airport-time-input-compact",
                              InputProps: {
                                endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                              },
                            },
                          }}
                        />
                      </div>
                    </div>
                  )}
                  
                  <div className="airport-flight-field">
                    <div className="airport-input-label">Flight Number</div>
                    <InputBase className="airport-input-base-compact" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} />
                  </div>
                  
                  {transportType !== "from" && (
                    // Show "Cab Required Time" only when NOT "From Bengaluru Airport"
                    <div className="airport-flight-field">
                      <div className="airport-input-label">Cab Required Time From Pick up Address</div>
                      <div className="airport-datetime-container">
                        <DatePicker
                          value={cabRequiredDate}
                          onChange={setCabRequiredDate}
                          format="dd-MMM-yyyy"
                          slotProps={{
                            textField: {
                              variant: "outlined",
                              className: "airport-date-input-compact",
                              InputProps: {
                                endAdornment: <img src={calendarIcon} alt="Calendar" className="airport-icon" />,
                              },
                            },
                          }}
                        />
                        <TimePicker
                          value={cabRequiredTime}
                          onChange={setCabRequiredTime}
                          format="hh:mm a"
                          slotProps={{
                            textField: {
                              variant: "outlined",
                              className: "airport-time-input-compact",
                              InputProps: {
                                endAdornment: <img src={clockIcon} alt="Clock" className="airport-icon" />,
                              },
                            },
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Box>

            {/* Cab Booking Details Section - Only show for single direction trips */}
            {transportType !== "both" && (
              <Box className="airport-form-section">
                <div className="airport-section-label">Cab Booking Details</div>
                <div className="airport-booking-row">
                  <div className="airport-booking-col">
                    <div className="airport-input-label">
                      {transportType === "from" ? "Drop Address" : "Pickup Address"} <span className="airport-required">*</span>
                    </div>
                    <InputBase className="airport-input-base" value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} />
                  </div>
                  <div className="airport-booking-col">
                    <div className="airport-input-label">Main/ Closest Area <span className="airport-required">*</span></div>
                    <Select 
                      fullWidth 
                      value={mainArea} 
                      onChange={(e) => setMainArea(e.target.value)} 
                      className="airport-select"
                    >
                      {mainAreaList.map(area => (
                        <MenuItem key={area.value} value={area.value}>{area.label}</MenuItem>
                      ))}
                    </Select>
                  </div>
                  <div className="airport-booking-col">
                    <div className="airport-input-label">Landmark/ Locality <span className="airport-required">*</span></div>
                    <InputBase className="airport-input-base" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
                  </div>
                </div>
              </Box>
            )}

            {/* Contact Details Section */}
            <Box className="airport-form-section">
              <div className="airport-section-label">Contact Details</div>
              <div className="airport-contact-row">
                <div className="airport-contact-col">
                  <div className="airport-input-label">Extension No <span className="airport-required">*</span></div>
                  <InputBase className="airport-input-base" value={extensionNo} onChange={(e) => setExtensionNo(e.target.value)} />
                </div>
                <div className="airport-contact-col">
                  <div className="airport-input-label">Mobile No <span className="airport-required">*</span></div>
                  <InputBase className="airport-input-base" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} />
                  <div className="airport-mobile-note">
                    <Checkbox checked={true} size="small" className="airport-checkbox" />
                    <span className="airport-note-text">We found this Mobile Number is different from Discover. Do you want to Update in Discover?</span>
                  </div>
                </div>
                <div className="airport-contact-col">
                  <div className="airport-input-label">Emergency Contact No <span className="airport-required">*</span></div>
                  <InputBase className="airport-input-base" value={emergencyNo} onChange={(e) => setEmergencyNo(e.target.value)} />
                </div>
              </div>
            </Box>

            {/* Comment Section */}
            <Box className="airport-form-section">
              <div className="airport-input-label">Comment (Max 500 Chars)</div>
              <InputBase 
                fullWidth 
                multiline 
                minRows={3} 
                maxRows={4} 
                value={comment} 
                onChange={(e) => setComment(e.target.value)} 
                className="airport-comment-input"
              />
            </Box>

            {/* Submit Button */}
            <Box className="airport-submit-row">
              <Button variant="contained" className="airport-submit-btn" onClick={handleSubmit}>
                Submit
              </Button>
            </Box>

            <Snackbar 
              open={snackbarOpen} 
              autoHideDuration={3000} 
              onClose={() => setSnackbarOpen(false)} 
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
              <Alert severity="success" sx={{ width: "100%" }}>
                Request submitted successfully!
              </Alert>
            </Snackbar>
          </Box>

          {/* Right Side - Note Section */}
          <Box className="airport-employee-right">
            <Box className="airport-note-pin">
              <IconButton onClick={() => setShowNote(true)} size="small">
                <img src={noteIcon} alt="Note" />
              </IconButton>
            </Box>
            {showNote && (
              <Box className="airport-note-section">
                <IconButton 
                  size="small" 
                  onClick={() => setShowNote(false)} 
                  className="airport-note-close"
                >
                  <img src={closeIcon} alt="Close" />
                </IconButton>
                <div className="airport-note-title">Note:</div>
                <ul className="airport-note-list">
                  <li>Security Escort is deployed for single lady travelers between 8pm - 7am.</li>
                  <li>Family members / fellow colleagues shall not be allowed to accompany.</li>
                  <li>In case of change in schedule update transport team 12 hours prior.</li>
                  <li>Toll/parking charges shall be paid by the driver.</li>
                  <li>Refrain from using the cab for any errands en-route.</li>
                  <li>Details shall be shared via email/SMS 1 hour prior to booking time.</li>
                  <li>Do reach out to Transport Team on 9740639191 / 7406999191 for any support.</li>
                </ul>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </LocalizationProvider>
  );
}