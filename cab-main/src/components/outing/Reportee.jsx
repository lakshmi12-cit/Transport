import React, { useState } from 'react';
import { 
  Select, 
  MenuItem, 
  InputBase, 
  Button, 
  Checkbox, 
  FormControlLabel,
  RadioGroup,
  Radio,
  TextareaAutosize
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import infoIcon from '../../assets/info.svg';
import pdfIcon from '../../assets/pdf-icon.svg';
import downloadIcon from '../../assets/download.svg';
import transferIcon from '../../assets/TransferWorkflow.svg';
import locationIcon from '../../assets/location.svg';
import noteIcon from '../../assets/note.svg';
import '../../styles/outing/Reportee.css';

const Reportee = () => {
  // State for form data
  const [cabType, setCabType] = useState('Team Lunch');
  const [project, setProject] = useState('IoT_Advanced_Features_DBR_ID_YY075');
  const [reportingBuilding, setReportingBuilding] = useState('Orion');
  const [requiredDate, setRequiredDate] = useState(new Date('2025-10-15'));
  const [venueDetails, setVenueDetails] = useState('XXX-XXX-XXX-XXX-XX');
  const [restaurantAddress, setRestaurantAddress] = useState('xxx-xxx-xxx-xxx-xx');
  const [numberOfVehicle, setNumberOfVehicle] = useState('2');
  const [numberOfPeoples, setNumberOfPeoples] = useState('20');
  const [seatingCapacity, setSeatingCapacity] = useState('25');
  const [vehicleType, setVehicleType] = useState('AC');
  const [vehicleTypeTeamLunch, setVehicleTypeTeamLunch] = useState('Tempo Traveller');
  const [oneWayDistance, setOneWayDistance] = useState('25 KM');
  const [endTime, setEndTime] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [extensionNo, setExtensionNo] = useState('2-03-719');
  const [mobileNo, setMobileNo] = useState('+91 7550142047');
  const [numberOfBuses, setNumberOfBuses] = useState('2');
  const [vehicleNumber, setVehicleNumber] = useState('12:00 PM');
  const [driverName, setDriverName] = useState('Shankar');
  const [driverNumber, setDriverNumber] = useState('7552114225');
  const [isApproved, setIsApproved] = useState(false);
  const [comments, setComments] = useState('');

  // Vehicle list data for Team Lunch
  const vehicleList = [
    {
      vehicleType: 'Alliance',
      numberOfBuses: '1',
      vehicleNumber: '30012541',
      driverName: 'Shankar',
      driverNumber: '7550142047'
    },
    {
      vehicleType: 'Tempo Traveller',
      numberOfBuses: '1',
      vehicleNumber: '60014671',
      driverName: 'Sajid Mehta',
      driverNumber: '7550142047'
    }
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div className="reportee-outer-container">
        {/* Note Pin - Top Right */}
        <div className="outing-reportee-note-pin">
          <img src={noteIcon} alt="Note" className="outing-reportee-note-pin-icon" />
        </div>
        
        <div className="reportee-main-content">
          {/* Left Side - Form */}
          <div className="reportee-form-section">
            {/* Cab Type */}
            <div className="reportee-section">
              <div className="section-label">Cab Type</div>
              <RadioGroup
                value={cabType}
                onChange={(e) => setCabType(e.target.value)}
                row
                className="cab-type-radio-group"
              >
                <FormControlLabel
                  value="Team Outing"
                  control={<Radio />}
                  label="Team Outing"
                  className="radio-label"
                />
                <FormControlLabel
                  value="Team Lunch"
                  control={<Radio />}
                  label="Team Lunch"
                  className="radio-label"
                />
              </RadioGroup>
            </div>

            {cabType === 'Team Outing' ? (
              // Team Outing Layout
              <>
                {/* Project Details */}
                <div className="reportee-section">
                  <div className="section-label">Project Details</div>
                  <div className="project-row">
                    <div className="project-col">
                      <div className="input-label">Project</div>
                      <Select
                        fullWidth
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
                        className="reportee-select"
                      >
                        <MenuItem value={project}>{project}</MenuItem>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Location Details */}
                <div className="reportee-section">
                  <div className="section-label">Location Details</div>
                  <div className="location-details-row">
                    <div className="location-col">
                      <div className="input-label">Reporting Building</div>
                      <Select
                        fullWidth
                        value={reportingBuilding}
                        onChange={(e) => setReportingBuilding(e.target.value)}
                        className="reportee-select"
                      >
                        <MenuItem value={reportingBuilding}>{reportingBuilding}</MenuItem>
                      </Select>
                    </div>
                    <div className="location-col">
                      <div className="input-label">Required Date</div>
                      <DatePicker
                        value={requiredDate}
                        onChange={(newValue) => setRequiredDate(newValue)}
                        className="reportee-date-input"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: 'outlined'
                          }
                        }}
                      />
                    </div>
                    <div className="location-col">
                      <div className="input-label">Venue / Resort Details</div>
                      <InputBase
                        fullWidth
                        value={venueDetails}
                        onChange={(e) => setVenueDetails(e.target.value)}
                        className="reportee-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Booking Details */}
                <div className="reportee-section">
                  <div className="section-label">Booking Details</div>
                  <div className="booking-details-row-1">
                    <div className="booking-col">
                      <div className="input-label">Number of Vehicle</div>
                      <Select
                        fullWidth
                        value={numberOfVehicle}
                        onChange={(e) => setNumberOfVehicle(e.target.value)}
                        className="reportee-select"
                      >
                        <MenuItem value={numberOfVehicle}>{numberOfVehicle}</MenuItem>
                      </Select>
                    </div>
                    <div className="booking-col">
                      <div className="input-label">Seating Capacity</div>
                      <Select
                        fullWidth
                        value={seatingCapacity}
                        onChange={(e) => setSeatingCapacity(e.target.value)}
                        className="reportee-select"
                      >
                        <MenuItem value={seatingCapacity}>{seatingCapacity}</MenuItem>
                      </Select>
                    </div>
                  </div>
                  <div className="booking-details-row-2">
                    <div className="booking-col">
                      <div className="input-label">Vehicle Type</div>
                      <Select
                        fullWidth
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="reportee-select"
                      >
                        <MenuItem value={vehicleType}>{vehicleType}</MenuItem>
                      </Select>
                    </div>
                    <div className="booking-col">
                      <div className="input-label">One way Distance from Office to Venue</div>
                      <InputBase
                        fullWidth
                        value={oneWayDistance}
                        onChange={(e) => setOneWayDistance(e.target.value)}
                        className="reportee-input"
                        endAdornment={
                          <img src={locationIcon} alt="Location" className="location-icon" />
                        }
                      />
                    </div>
                  </div>
                  <div className="booking-details-row-3">
                    <div className="booking-col">
                      <div className="input-label">End Time at Office</div>
                      <TimePicker
                        value={endTime}
                        onChange={(newValue) => setEndTime(newValue)}
                        className="reportee-time-input"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: 'outlined'
                          }
                        }}
                      />
                    </div>
                    <div className="booking-col">
                      <div className="input-label">Start Time from Office</div>
                      <TimePicker
                        value={startTime}
                        onChange={(newValue) => setStartTime(newValue)}
                        className="reportee-time-input"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: 'outlined'
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="reportee-section">
                  <div className="section-label">Contact Details</div>
                  <div className="contact-details-row">
                    <div className="contact-col">
                      <div className="input-label">Extension No *</div>
                      <InputBase
                        fullWidth
                        value={extensionNo}
                        onChange={(e) => setExtensionNo(e.target.value)}
                        className="reportee-input"
                      />
                    </div>
                    <div className="contact-col">
                      <div className="input-label">Mobile No *</div>
                      <InputBase
                        fullWidth
                        value={mobileNo}
                        onChange={(e) => setMobileNo(e.target.value)}
                        className="reportee-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Attachment */}
                <div className="reportee-section">
                  <div className="section-label">Attachment</div>
                  <div className="reportee-pdf-preview">
                    <img src={pdfIcon} alt="PDF" className="pdf-icon" />
                    <div className="pdf-details">
                      <div className="pdf-label">Quote details.pdf</div>
                      <div className="pdf-meta">11 Sep, 2023 · 12:24pm · 1.3MB</div>
                    </div>
                    <Button className="pdf-download-btn">
                      <img src={downloadIcon} alt="Download" className="download-icon" />
                    </Button>
                  </div>
                </div>

                {/* Approval Checkbox */}
                <div className="reportee-section">
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={isApproved}
                        onChange={(e) => setIsApproved(e.target.checked)}
                      />
                    }
                    label="I Confirm My Single Approval"
                    className="approval-checkbox"
                  />
                </div>
              </>
            ) : (
              // Team Lunch Layout - Updated to match the image
              <>
                {/* Location Details for Team Lunch */}
                <div className="reportee-section">
                  <div className="section-label">Location Details</div>
                  <div className="team-lunch-location-row">
                    <div className="team-lunch-col">
                      <div className="input-label">Reporting Building</div>
                      <Select
                        fullWidth
                        value={reportingBuilding}
                        onChange={(e) => setReportingBuilding(e.target.value)}
                        className="team-lunch-select"
                      >
                        <MenuItem value="Orion">Orion</MenuItem>
                      </Select>
                    </div>
                    <div className="team-lunch-col">
                      <div className="input-label">Restaurant Address</div>
                      <InputBase
                        fullWidth
                        value={restaurantAddress}
                        onChange={(e) => setRestaurantAddress(e.target.value)}
                        className="team-lunch-input"
                        endAdornment={
                          <img src={locationIcon} alt="Location" className="location-icon" />
                        }
                      />
                    </div>
                    <div className="team-lunch-col">
                      <div className="input-label">Required Date</div>
                      <DatePicker
                        value={requiredDate}
                        onChange={(newValue) => setRequiredDate(newValue)}
                        className="team-lunch-date-input"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: 'outlined'
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Booking Details for Team Lunch */}
                <div className="reportee-section">
                  <div className="section-label">Booking Details</div>
                  <div className="team-lunch-booking-row">
                    <div className="team-lunch-col">
                      <div className="input-label">Number of Peoples (Minimum 10)</div>
                      <Select
                        fullWidth
                        value={numberOfPeoples}
                        onChange={(e) => setNumberOfPeoples(e.target.value)}
                        className="team-lunch-select"
                      >
                        <MenuItem value={numberOfPeoples}>{numberOfPeoples}</MenuItem>
                      </Select>
                    </div>
                    <div className="team-lunch-col">
                      <div className="input-label">Start Time from Office</div>
                      <TimePicker
                        value={startTime}
                        onChange={(newValue) => setStartTime(newValue)}
                        className="team-lunch-time-input"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: 'outlined'
                          }
                        }}
                      />
                    </div>
                    <div className="team-lunch-col">
                      <div className="input-label">End Time at Office</div>
                      <TimePicker
                        value={endTime}
                        onChange={(newValue) => setEndTime(newValue)}
                        className="team-lunch-time-input"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            variant: 'outlined'
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Personal Details for Team Lunch */}
                <div className="reportee-section">
  <div className="section-label">Personal Details</div>
  <div className="personal-details-row">
    <div className="personal-col">
      <div className="input-label">Extension No *</div>
      <InputBase
        fullWidth
        value={extensionNo}
        onChange={(e) => setExtensionNo(e.target.value)}
        className="personal-input"
      />
    </div>
    <div className="personal-col">
      <div className="input-label">Mobile No *</div>
      <InputBase
        fullWidth
        value={mobileNo}
        onChange={(e) => setMobileNo(e.target.value)}
        className="personal-input"
      />
    </div>
  </div>
</div>
                {/* Admin / Trip Details for Team Lunch */}
                <div className="reportee-section">
                  <div className="section-label">Admin / Trip Details</div>
                  <div className="team-lunch-admin-section">
                    <div className="team-lunch-admin-row-1">
                      <div className="team-lunch-col">
                        <div className="input-label">Number of Buses Allocated</div>
                        <Select
                          fullWidth
                          value={numberOfBuses}
                          onChange={(e) => setNumberOfBuses(e.target.value)}
                          className="team-lunch-white-select"
                        >
                          <MenuItem value={numberOfBuses}>{numberOfBuses}</MenuItem>
                        </Select>
                      </div>
                      <div className="team-lunch-col">
                        <div className="input-label">Vehicle Type</div>
                        <Select
                          fullWidth
                          value={vehicleTypeTeamLunch}
                          onChange={(e) => setVehicleTypeTeamLunch(e.target.value)}
                          className="team-lunch-white-select"
                        >
                          <MenuItem value={vehicleTypeTeamLunch}>{vehicleTypeTeamLunch}</MenuItem>
                        </Select>
                      </div>
                      <div className="team-lunch-col">
                        <div className="input-label">Vehicle Number</div>
                        <InputBase
                          fullWidth
                          value={vehicleNumber}
                          onChange={(e) => setVehicleNumber(e.target.value)}
                          className="team-lunch-white-input"
                        />
                      </div>
                    </div>
                    <div className="team-lunch-admin-row-2">
                      <div className="team-lunch-col">
                        <div className="input-label">Driver Name</div>
                        <InputBase
                          fullWidth
                          value={driverName}
                          onChange={(e) => setDriverName(e.target.value)}
                          className="team-lunch-white-input"
                        />
                      </div>
                      <div className="team-lunch-col">
                        <div className="input-label">Driver Number</div>
                        <InputBase
                          fullWidth
                          value={driverNumber}
                          onChange={(e) => setDriverNumber(e.target.value)}
                          className="team-lunch-white-input"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vehicle List for Team Lunch */}
                <div className="reportee-section">
                  <div className="section-label">Vehicle List</div>
                  <div className="vehicle-list-table">
                    <table className="team-lunch-table">
                      <thead>
                        <tr>
                          <th>Vehicle Type</th>
                          <th>Number of Buses Allocated</th>
                          <th>Vehicle Number</th>
                          <th>Driver Name</th>
                          <th>Driver Number</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vehicleList.map((vehicle, index) => (
                          <tr key={index}>
                            <td>{vehicle.vehicleType}</td>
                            <td>{vehicle.numberOfBuses}</td>
                            <td>{vehicle.vehicleNumber}</td>
                            <td>{vehicle.driverName}</td>
                            <td>{vehicle.driverNumber}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Side - Quote Details (only for Team Outing) */}
          {cabType === 'Team Outing' && (
            <div className="reportee-quote-section">
              <div className="quote-header">
                <img src={infoIcon} alt="Info" className="info-icon" />
                <span className="quote-title">Quote Details</span>
              </div>
              <div className="quote-note">
                No show cost of 8/80 kms - min billing will be applied. Toll, Parking and GST will be added based on the actual usage
              </div>
              
              <table className="quote-table">
                <thead>
                  <tr>
                    <th>Slab Cost</th>
                    <th>Rate</th>
                    <th>Usage</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Kms</td>
                    <td>1020.00</td>
                    <td>7</td>
                    <td>32400</td>
                  </tr>
                  <tr>
                    <td>Extra Kms (As per actual)</td>
                    <td>50.00</td>
                    <td>380*2</td>
                    <td>38000</td>
                  </tr>
                  <tr>
                    <td>Driver Night Bata (After 10PM)</td>
                    <td>800</td>
                    <td>0</td>
                    <td>0</td>
                  </tr>
                  <tr>
                    <td>Bata for 120 kms + 380*2 Extra Kms + Driver Night Bata</td>
                    <td></td>
                    <td></td>
                    <td>70400</td>
                  </tr>
                  <tr>
                    <td>Toll, Parking, Tax Extra (As per actual)</td>
                    <td></td>
                    <td></td>
                    <td>0</td>
                  </tr>
                  <tr className="quote-total-row">
                    <td className="quote-total-cell">Total</td>
                    <td className="quote-total-cell"></td>
                    <td className="quote-total-cell"></td>
                    <td className="quote-total-cell">70400</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </LocalizationProvider>
  );
};

export default Reportee;