import React, { useState } from "react";
import { Box, Button, InputBase, Select, MenuItem, Radio, RadioGroup, FormControlLabel, IconButton, Checkbox } from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import calendarIcon from "../../assets/Calendar2.svg";
import clockIcon from "../../assets/clock.svg";
import pdfIcon from "../../assets/pdf-icon.svg";
import downloadIcon from "../../assets/download.svg";
import deleteIcon from "../../assets/delete.svg";
import noteIcon from "../../assets/note.svg";
import "../../styles/airport/GA_approval.css";
import refreshSyncIcon from "../../assets/refresh_sync_icon.svg";
const mainAreaList = [
  { value: "A Narayanapura", label: "A Narayanapura" },
  { value: "Banaswadi", label: "Banaswadi" },
  { value: "KR Puram", label: "KR Puram" },
];

const vehicleModelList = [
  { value: "Tata Indica", label: "Tata Indica" },
  { value: "Maruti Swift", label: "Maruti Swift" },
  { value: "Toyota Innova", label: "Toyota Innova" },
];

export default function GA_approval() {
  const [transportType, setTransportType] = useState("both");
  const [departureDate, setDepartureDate] = useState(new Date("2025-06-06"));
  const [departureTime, setDepartureTime] = useState(new Date());
  const [flightNumber, setFlightNumber] = useState("QR673");
  
  // Arrival details
  const [arrivalDate, setArrivalDate] = useState(new Date("2025-06-06"));
  const [arrivalTime, setArrivalTime] = useState(new Date());
  const [arrivalFlightNumber, setArrivalFlightNumber] = useState("QR673");
  
  const [pickupAddress, setPickupAddress] = useState("A Narayanapura");
  const [mainArea, setMainArea] = useState("A Narayanapura");
  const [landmark, setLandmark] = useState("A Narayanapura");
  
  const [dropAddress, setDropAddress] = useState("A Narayanapura");
  const [dropMainArea, setDropMainArea] = useState("A Narayanapura");
  const [dropLandmark, setDropLandmark] = useState("A Narayanapura");
  
  const [extensionNo, setExtensionNo] = useState("2-03-719");
  const [mobileNo, setMobileNo] = useState("+91 7550142047");
  const [emergencyNo, setEmergencyNo] = useState("+91 7550142047");
  
  const [tripDetails, setTripDetails] = useState("trip");
  const [driverDetails, setDriverDetails] = useState("driver");
  const [vendorName, setVendorName] = useState("Alliance");
  const [tripSheetNo, setTripSheetNo] = useState("30012541");
  const [tripScheduleFor, setTripScheduleFor] = useState(new Date("2025-08-15"));
  const [vehicleModel, setVehicleModel] = useState("Tata Indica");
  const [vehicleNo, setVehicleNo] = useState("KA-03-MH-2880");
  
  const [vehicleList] = useState([
    {
      vendorName: "Alliance",
      bookingType: "Pickup",
      tripSheetNo: "30012541",
      tripScheduleFor: "15-Aug-2025",
      vehicleModel: "Tata Indica",
      vehicleNo: "KA-03-MH-2880"
    }
  ]);

  const [comment, setComment] = useState("xxx xx xxx xxx xxx");

  // File states
  const [requestChittyTicket] = useState({
    name: "Req Request Chitty flight ticket.pdf",
    date: "11 Sep 2023",
    size: "1.5MB"
  });

  const [purchaseOrderTicket] = useState({
    name: "PO Purchase Chitty flight ticket.pdf",
    date: "11 Sep 2023",
    size: "1.5MB"
  });
  
  const handleApprove = () => {
    console.log("Approved");
  };

  const handleReject = () => {
    console.log("Rejected");
  };

  const downloadFile = (fileName) => {
    console.log(`Downloading ${fileName}`);
  };

   
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box className="ga-approval-container">
        {/* Note Pin - Top Right */}
        <Box className="ga-note-pin">
          <img src={noteIcon} alt="Note" className="ga-note-pin-icon" />
        </Box>
        
        <Box className="ga-approval-main">
          <Box className="ga-approval-left">
            {/* Cab Type Section */}
            <Box className="ga-form-section">
              <div className="ga-section-label">Cab Type</div>
              <div className="ga-cab-type">
                <Radio checked={true} size="small" />
                <span className="ga-cab-type-text">Airport Transfer (for Official Biz Trip only)</span>
              </div>
            </Box>

            {/* Transport Type Section */}
            <Box className="ga-form-section">
              <div className="ga-section-label">Transport Type</div>
              <RadioGroup row value={transportType} onChange={(e) => setTransportType(e.target.value)} className="ga-transport-radio-group">
                <FormControlLabel value="to" control={<Radio size="small" />} label="To Bengaluru Airport" />
                <FormControlLabel value="from" control={<Radio size="small" />} label="From Bengaluru Airport" />
                <FormControlLabel value="both" control={<Radio size="small" />} label="Both" />
              </RadioGroup>
            </Box>

            {/* Flight Details Section */}
            <Box className="ga-form-section">
              <div className="ga-section-label">Flight Details</div>
              
              {/* Upload Attachments Section */}
              <Box className="ga-upload-section">
                <div className="ga-input-label">Uploaded Attachments</div>
                <Box className="ga-attachments-container">
                  {/* Request Chitty Ticket */}
                  <Box className="ga-attachment-chip">
                    <img src={pdfIcon} alt="PDF" className="ga-pdf-icon" />
                    <div className="ga-attachment-info">
                      <div className="ga-attachment-name">Req Request Chitty flight ticket.pdf</div>
                      <div className="ga-attachment-meta">11 Sep 2023 • 12:24pm • 1.5MB</div>
                    </div>
                    <IconButton size="small" onClick={() => downloadFile(requestChittyTicket.name)} className="ga-download-btn">
                      <img src={downloadIcon} alt="Download" />
                    </IconButton>
                  </Box>

                  {/* Purchase Order Ticket */}
                  <Box className="ga-attachment-chip">
                    <img src={pdfIcon} alt="PDF" className="ga-pdf-icon" />
                    <div className="ga-attachment-info">
                      <div className="ga-attachment-name">PO Purchase Chitty flight ticket.pdf</div>
                      <div className="ga-attachment-meta">11 Sep 2023 • 12:24pm • 1.5MB</div>
                    </div>
                    <IconButton size="small" onClick={() => downloadFile(purchaseOrderTicket.name)} className="ga-download-btn">
                      <img src={downloadIcon} alt="Download" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>

              {/* Departure Details Section */}
              <div className="ga-details-section">
                <div className="ga-details-section-label">Departure Details</div>
                
                {/* Flight Departure Time and Flight Number Row */}
                <div className="ga-flight-row">
                  <div className="ga-flight-time-field">
                    <div className="ga-field-label">Flight Departure Time</div>
                    <div className="ga-datetime-row">
                      <DatePicker
                        value={departureDate}
                        onChange={setDepartureDate}
                        format="dd-MMM-yyyy"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "ga-date-picker",
                            InputProps: {
                              endAdornment: <img src={calendarIcon} alt="Calendar" className="ga-input-icon" />,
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
                            className: "ga-time-picker",
                            InputProps: {
                              endAdornment: <img src={clockIcon} alt="Clock" className="ga-input-icon" />,
                            },
                          },
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="ga-flight-number-field">
                    <div className="ga-field-label">Flight Number</div>
                    <InputBase className="ga-text-input" value={flightNumber} readOnly />
                  </div>
                </div>
                
                {/* Address Row */}
                <div className="ga-address-row">
                  <div className="ga-address-field">
                    <div className="ga-field-label">Pickup Address <span className="ga-required">*</span></div>
                    <InputBase className="ga-text-input" value={pickupAddress} readOnly />
                  </div>
                  <div className="ga-address-field">
                    <div className="ga-field-label">Main/ Closest Area <span className="ga-required">*</span></div>
                    <Select 
                      fullWidth 
                      value={mainArea} 
                      className="ga-select-input"
                      disabled
                    >
                      {mainAreaList.map(area => (
                        <MenuItem key={area.value} value={area.value}>{area.label}</MenuItem>
                      ))}
                    </Select>
                  </div>
                  <div className="ga-address-field">
                    <div className="ga-field-label">Landmark/ Locality <span className="ga-required">*</span></div>
                    <InputBase className="ga-text-input" value={landmark} readOnly />
                  </div>
                </div>
              </div>

              {/* Arrival Details Section */}
              <div className="ga-details-section">
                <div className="ga-details-section-label">Arrival Details</div>
                
                {/* Flight Arrival Time and Flight Number Row */}
                <div className="ga-flight-row">
                  <div className="ga-flight-time-field">
                    <div className="ga-field-label">Flight Arrival Time</div>
                    <div className="ga-datetime-row">
                      <DatePicker
                        value={arrivalDate}
                        onChange={setArrivalDate}
                        format="dd-MMM-yyyy"
                        slotProps={{
                          textField: {
                            variant: "outlined",
                            className: "ga-date-picker",
                            InputProps: {
                              endAdornment: <img src={calendarIcon} alt="Calendar" className="ga-input-icon" />,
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
                            className: "ga-time-picker",
                            InputProps: {
                              endAdornment: <img src={clockIcon} alt="Clock" className="ga-input-icon" />,
                            },
                          },
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="ga-flight-number-field">
                    <div className="ga-field-label">Flight Number</div>
                    <InputBase className="ga-text-input" value={arrivalFlightNumber} readOnly />
                  </div>
                </div>
                
                {/* Drop Address Row */}
                <div className="ga-address-row">
                  <div className="ga-address-field">
                    <div className="ga-field-label">Drop Address <span className="ga-required">*</span></div>
                    <InputBase className="ga-text-input" value={dropAddress} readOnly />
                  </div>
                  <div className="ga-address-field">
                    <div className="ga-field-label">Main/ Closest Area <span className="ga-required">*</span></div>
                    <Select 
                      fullWidth 
                      value={dropMainArea} 
                      className="ga-select-input"
                      disabled
                    >
                      {mainAreaList.map(area => (
                        <MenuItem key={area.value} value={area.value}>{area.label}</MenuItem>
                      ))}
                    </Select>
                  </div>
                  <div className="ga-address-field">
                    <div className="ga-field-label">Landmark/ Locality <span className="ga-required">*</span></div>
                    <InputBase className="ga-text-input" value={dropLandmark} readOnly />
                  </div>
                </div>
              </div>
            </Box>

            {/* Contact Details Section */}
            <Box className="ga-form-section">
              <div className="ga-section-label">Contact Details</div>
              <div className="ga-contact-row">
                <div className="ga-contact-field">
                  <div className="ga-field-label">Extension No <span className="ga-required">*</span></div>
                  <InputBase className="ga-text-input" value={extensionNo} readOnly />
                </div>
                <div className="ga-contact-field">
                  <div className="ga-field-label">Mobile No <span className="ga-required">*</span></div>
                  <InputBase className="ga-text-input" value={mobileNo} readOnly />
                  <div className="ga-mobile-note">
                    <Checkbox checked={true} size="small" className="ga-checkbox" disabled />
                    <span className="ga-note-text">We found this Mobile Number is different from Discover. Do you want to Update in Discover?</span>
                  </div>
                </div>
                <div className="ga-contact-field">
                  <div className="ga-field-label">Emergency Contact No <span className="ga-required">*</span></div>
                  <InputBase className="ga-text-input" value={emergencyNo} readOnly />
                </div>
              </div>
            </Box>

            {/* Trip Details Section */}
            <Box className="ga-form-section">
              <div className="ga-trip-radio-group">
                <RadioGroup row value={tripDetails} onChange={(e) => setTripDetails(e.target.value)}>
                  <FormControlLabel value="trip" control={<Radio size="small" />} label="Trip Details" />
                  <FormControlLabel value="driver" control={<Radio size="small" />} label="Driver Details" />
                </RadioGroup>
              </div>
              
              {/* Trip Details Row 1 */}
              <div className="ga-trip-row">
                <div className="ga-trip-field">
                  <div className="ga-field-label">Vendor Name</div>
                  <InputBase className="ga-text-input" value={vendorName} onChange={(e) => setVendorName(e.target.value)} />
                </div>
                <div className="ga-trip-field">
                  <div className="ga-field-label">Trip Sheet No</div>
                  <InputBase className="ga-text-input" value={tripSheetNo} onChange={(e) => setTripSheetNo(e.target.value)} />
                </div>
                <div className="ga-trip-schedule-field">
                  <div className="ga-field-label">Trip Schedule for <span className="ga-required">*</span></div>
                  <div className="ga-datetime-row">
                    <DatePicker
                      value={tripScheduleFor}
                      onChange={setTripScheduleFor}
                      format="dd-MMM-yyyy"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "ga-date-picker",
                          InputProps: {
                            endAdornment: <img src={calendarIcon} alt="Calendar" className="ga-input-icon" />,
                          },
                        },
                      }}
                    />
                    <TimePicker
                      value={tripScheduleFor}
                      onChange={setTripScheduleFor}
                      format="hh:mm a"
                      slotProps={{
                        textField: {
                          variant: "outlined",
                          className: "ga-time-picker",
                          InputProps: {
                            endAdornment: <img src={clockIcon} alt="Clock" className="ga-input-icon" />,
                          },
                        },
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Trip Details Row 2 */}
              <div className="ga-vehicle-row">
                <div className="ga-vehicle-field">
                  <div className="ga-field-label">Vehicle Model</div>
                  <Select 
                    fullWidth 
                    value={vehicleModel} 
                    onChange={(e) => setVehicleModel(e.target.value)}
                    className="ga-select-input"
                  >
                    {vehicleModelList.map(model => (
                      <MenuItem key={model.value} value={model.value}>{model.label}</MenuItem>
                    ))}
                  </Select>
                </div>
                <div className="ga-vehicle-field">
                  <div className="ga-field-label">Vehicle No</div>
                  <InputBase className="ga-text-input" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value)} />
                </div>
              </div>
            </Box>

            {/* Vehicle List Section */}
            <Box className="ga-form-section">
              <div className="ga-section-label">Vehicle List</div>
              <div className="ga-vehicle-list-table">
                <div className="ga-table-header">
                  <div className="ga-table-cell">Vendor Name</div>
                  <div className="ga-table-cell">Booking Type</div>
                  <div className="ga-table-cell">Trip Sheet No</div>
                  <div className="ga-table-cell">Trip Schedule for</div>
                  <div className="ga-table-cell">Vehicle Model</div>
                  <div className="ga-table-cell">Vehicle No</div>
                </div>
                {vehicleList.map((vehicle, index) => (
                  <div key={index} className="ga-table-row">
                    <div className="ga-table-cell">{vehicle.vendorName}</div>
                    <div className="ga-table-cell">{vehicle.bookingType}</div>
                    <div className="ga-table-cell">{vehicle.tripSheetNo}</div>
                    <div className="ga-table-cell">{vehicle.tripScheduleFor}</div>
                    <div className="ga-table-cell">{vehicle.vehicleModel}</div>
                    <div className="ga-table-cell">{vehicle.vehicleNo}</div>
                  </div>
                ))}
              </div>
            </Box>

            {/* Comment Section */}
            <Box className="ga-form-section">
              <div className="ga-field-label">Comment (Max 500 Chars)</div>
              <InputBase 
                fullWidth 
                multiline 
                minRows={3} 
                maxRows={4} 
                value={comment} 
                onChange={(e) => setComment(e.target.value)} 
                className="ga-comment-input"
              />
            </Box>

            {/* Action Buttons */}
            <Box className="ga-action-row">
              <Button variant="outlined" className="ga-reject-btn" onClick={handleReject}>
                Reject
              </Button>
              <Button variant="contained" className="ga-approve-btn" onClick={handleApprove}>
                Approve
              </Button>
            </Box>

             {/* Transfer Workflow Section */}
              <Box className="transfer-workflow-section">
  <div className="transfer-workflow-title-row">
    <img src={refreshSyncIcon} alt="Transfer Icon" className="transfer-workflow-icon" />
    <span className="transfer-workflow-title">Transfer Workflow</span>
  </div>
  <IconButton className="transfer-arrow-btn">
    <span className="transfer-arrow-icon">&#8250;</span>
  </IconButton>
</Box>

          </Box>
        </Box>
      </Box>
    </LocalizationProvider>
  );
}