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
  Chip,
  IconButton,
  Grid,
  Snackbar,
  Alert,
} from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import calendarIcon from "../../assets/Calendar2.svg";
import clockIcon from "../../assets/clock.svg";
import pdfIcon from "../../assets/pdf-icon.svg";
import downloadIcon from "../../assets/download.svg";
import deleteIcon from "../../assets/delete.svg";
import noteIcon from "../../assets/note.svg";
import "../../styles/airport/cab_coordinator_pickup.css";
import refreshSyncIcon from "../../assets/refresh_sync_icon.svg";
import addcircle from "../../assets/add_circle.svg";
const mainAreaList = [
  { value: "A Narayanapura", label: "A Narayanapura" },
  { value: "Banaswadi", label: "Banaswadi" },
  { value: "KR Puram", label: "KR Puram" },
];

export default function CabCoordinatorPickup() {
  // Form states
  const [transportType, setTransportType] = useState("both");
  const [departureDate, setDepartureDate] = useState(new Date("2025-06-06"));
  const [departureTime, setDepartureTime] = useState(new Date("2025-06-06T12:00:00"));
  const [flightNumber, setFlightNumber] = useState("QR673");
  const [cabRequiredDate, setCabRequiredDate] = useState(new Date("2025-06-06"));
  const [cabRequiredTime, setCabRequiredTime] = useState(new Date("2025-06-06T12:00:00"));

  const [arrivalDate, setArrivalDate] = useState(new Date("2025-06-06"));
  const [arrivalTime, setArrivalTime] = useState(new Date("2025-06-06T12:00:00"));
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

  const [departureTicket, setDepartureTicket] = useState({
    name: "Mr Priyank Chhipa flight ticket.pdf",
    date: "11 Sep, 2023",
    time: "12:24pm",
    size: "1.3MB",
  });
  const [arrivalTicket, setArrivalTicket] = useState({
    name: "Mr Priyank Chhipa flight ticket.pdf",
    date: "11 Sep, 2023",
    time: "12:24pm",
    size: "1.3MB",
  });

  // Trip Details states
  const [tripDetails, setTripDetails] = useState("trip");
  const [vendorName, setVendorName] = useState("Alliance");
  const [tripSheetNo, setTripSheetNo] = useState("30012541");
  const [tripScheduleDate, setTripScheduleDate] = useState(new Date("2025-08-15"));
  const [tripScheduleTime, setTripScheduleTime] = useState(new Date("2025-08-15T12:00:00"));
  const [vehicleModel, setVehicleModel] = useState("Tata Indica");
  const [taxiIndex, setTaxiIndex] = useState("KA-03-MH-2880");
  const [vehicleList, setVehicleList] = useState([
    {
      vendorName: "Alliance",
      bookingType: "Pickup",
      tripSheetNo: "30012541",
      tripScheduleFor: "15-Aug-2025",
      vehicleModel: "Tata Indica",
      vehicleNo: "KA-03-MH-2880",
    },
  ]);

  // File handlers
  const handleDepartureTicketUpload = () => {};
  const handleArrivalTicketUpload = () => {};
  const removeDepartureTicket = () => setDepartureTicket(null);
  const removeArrivalTicket = () => setArrivalTicket(null);

  // Add vehicle handler
  const handleAddVehicle = () => {
    if (!vendorName || !tripSheetNo || !tripScheduleDate || !vehicleModel || !taxiIndex) return;
    setVehicleList([
      ...vehicleList,
      {
        vendorName,
        bookingType: "Pickup",
        tripSheetNo,
        tripScheduleFor: tripScheduleDate
          ? tripScheduleDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
          : "",
        vehicleModel,
        vehicleNo: taxiIndex,
      },
    ]);
    setTaxiIndex("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSnackbarOpen(true);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box className="airport-cab-coordinator-container">
        {/* Note Pin - Top Right */}
        <Box className="airport-note-pin">
          <img src={noteIcon} alt="Note" className="airport-note-pin-icon" />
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
            
            {/* Uploaded Attachment */}
            <Box className="airport-attachment-section">
              <div className="airport-input-label">Uploaded Attachment</div>
              <Box className="airport-attachment-chips">
                {departureTicket && (
                  <Box className="airport-ticket-chip">
                    <Box className="airport-pdf-badge">PDF</Box>
                    <Box className="airport-ticket-info">
                      <div className="airport-ticket-name">{departureTicket.name}</div>
                      <div className="airport-ticket-meta">
                        {departureTicket.date} • {departureTicket.time} • {departureTicket.size}
                      </div>
                    </Box>
                    <IconButton size="small" className="airport-download-btn">
                      <img src={downloadIcon} alt="Download" />
                    </IconButton>
                    <IconButton size="small" onClick={removeDepartureTicket} className="airport-delete-btn">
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
                    <IconButton size="small" className="airport-download-btn">
                      <img src={downloadIcon} alt="Download" />
                    </IconButton>
                    <IconButton size="small" onClick={removeArrivalTicket} className="airport-delete-btn">
                      <img src={deleteIcon} alt="Remove" />
                    </IconButton>
                  </Box>
                )}
              </Box>
            </Box>

            {/* Departure Details */}
            <Box className="airport-details-section">
              <div className="airport-details-label">Departure Details</div>
              <Box className="airport-form-row airport-three-columns">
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
              <Box className="airport-form-row airport-three-columns">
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
            </Box>

            {/* Arrival Details */}
            <Box className="airport-details-section">
              <div className="airport-details-label">Arrival Details</div>
              <Box className="airport-form-row airport-two-columns">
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
              <Box className="airport-form-row airport-three-columns">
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
            </Box>
          </Box>

          {/* Contact Details */}
          <Box className="airport-form-section">
            <div className="airport-section-label">Contact Details</div>
            <Box className="airport-form-row airport-three-columns">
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

          {/* Trip Details */}
           <Box className="airport-form-section">
            <Box className="airport-trip-radio-section">
              <FormControlLabel
                value="trip"
                control={<Radio size="small" checked={tripDetails === "trip"} />}
                label="Trip Details"
                onChange={() => setTripDetails("trip")}
              />
              <FormControlLabel
                value="driver"
                control={<Radio size="small" checked={tripDetails === "driver"} />}
                label="Driver Details"
                onChange={() => setTripDetails("driver")}
              />
            </Box>
            
            {/* First Row: Vendor Name, Trip Sheet No, Trip Schedule for */}
            <Box className="airport-trip-first-row">
              <Box className="airport-form-col">
                <div className="airport-input-label">Vendor Name</div>
                <InputBase className="airport-input-base" value={vendorName} onChange={(e) => setVendorName(e.target.value)} />
              </Box>
              <Box className="airport-form-col">
                <div className="airport-input-label">Trip Sheet No</div>
                <InputBase className="airport-input-base" value={tripSheetNo} onChange={(e) => setTripSheetNo(e.target.value)} />
              </Box>
              <Box className="airport-form-col">
                <div className="airport-input-label">
                  Trip Schedule for <span className="airport-required">*</span>
                </div>
                <Box className="airport-datetime-container">
                  <DatePicker
                    value={tripScheduleDate}
                    onChange={setTripScheduleDate}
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
                    value={tripScheduleTime}
                    onChange={setTripScheduleTime}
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
            
            <Box className="airport-form-row airport-two-columns-with-add">
              <Box className="airport-form-col">
                <div className="airport-input-label">Vehicle Model</div>
                <InputBase className="airport-input-base" value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} />
              </Box>
              <Box className="airport-form-col-with-add">
                <div className="airport-input-label">Vehicle No</div>
                <Box className="airport-input-with-add">
                  <InputBase
                    className="airport-input-base"
                    value={taxiIndex}
                    onChange={(e) => setTaxiIndex(e.target.value)}
                  />
                 <Button
  variant="outlined"
  className="airport-big-add-btn"
  onClick={handleAddVehicle}
  startIcon={<img src={addcircle} alt="Add" className="airport-addcircle-icon" />}
>
  Add
</Button>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Vehicle List */}
          <Box className="airport-form-section">
            <div className="airport-section-label">Vehicle List</div>
            <Box className="airport-vehicle-table">
              <Box className="airport-vehicle-header">
                <div>Vendor Name</div>
                <div>Booking Type</div>
                <div>Trip Sheet No</div>
                <div>Trip Schedule for</div>
                <div>Vehicle Model</div>
                <div>Vehicle No</div>
              </Box>
              {vehicleList.map((vehicle, idx) => (
                <Box key={idx} className="airport-vehicle-row">
                  <div>{vehicle.vendorName}</div>
                  <div>{vehicle.bookingType}</div>
                  <div>{vehicle.tripSheetNo}</div>
                  <div>{vehicle.tripScheduleFor}</div>
                  <div>{vehicle.vehicleModel}</div>
                  <div>{vehicle.vehicleNo}</div>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Comment Section */}
          <Box className="airport-form-section">
            <div className="airport-input-label">Comment (Max 500 Chars)</div>
            <InputBase
              fullWidth
              multiline
              minRows={4}
              maxRows={6}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="airport-comment-input"
            />
          </Box>

          {/* Submit Buttons */}
          <Box className="airport-submit-section">
            <Button variant="outlined" className="airport-reject-btn">
              Reject
            </Button>
            <Button variant="contained" type="submit" className="airport-approval-btn">
              Approval
            </Button>
          </Box>

          {/* Transfer Workflow */}
          <Box className="transfer-workflow-section">
  <div className="transfer-workflow-title-row">
    <img src={refreshSyncIcon} alt="Transfer Icon" className="transfer-workflow-icon" />
    <span className="transfer-workflow-title">Transfer Workflow</span>
  </div>
  <IconButton className="transfer-arrow-btn">
    <span className="transfer-arrow-icon">&#8250;</span>
  </IconButton>
</Box>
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