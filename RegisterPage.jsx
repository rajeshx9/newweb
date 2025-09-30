import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { BorderBeam } from '../components/common/BorderBeam.jsx';

// Mock API call to fetch colleges
const fetchColleges = async () => {
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
  return [
    'Indian Institute of Technology, Bombay',
    'Mahakal Institute of Technology,ujjain',
    'Indian Institute of Technology, Delhi',
    'Indian Institute of Technology, Delhi',
    'Indian Institute of Technology, Madras',
    'Indian Institute of Technology, Kanpur',
    'Indian Institute of Technology, Kharagpur',
    'National Institute of Technology, Trichy',
    'National Institute of Technology, Warangal',
    'Vellore Institute of Technology',
    'Birla Institute of Technology and Science, Pilani',
  ];
};

const courses = ['B.Tech', 'BCA', 'MBA', 'M.Tech', 'B.Sc', 'B.Com'];

const InputField = ({ id, name, type, placeholder, value, onChange, error }) => (
  <div>
    <label htmlFor={id} className="sr-only">{placeholder}</label>
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className={`appearance-none rounded-md relative block w-full px-3 py-3 bg-gray-900 border ${error ? 'border-red-500' : 'border-gray-700'} placeholder-gray-500 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm`}
      placeholder={placeholder}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const SelectField = ({ id, name, value, onChange, children, error }) => (
  <div>
    <label htmlFor={id} className="sr-only">{name}</label>
    <select
      id={id}
      name={name}
      required
      value={value}
      onChange={onChange}
      className={`appearance-none rounded-md relative block w-full px-3 py-3 bg-gray-900 border ${error ? 'border-red-500' : 'border-gray-700'} placeholder-gray-500 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm`}
    >
      {children}
    </select>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const CollegeSelect = ({ value, onSelect }) => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false); 

  useEffect(() => {
    fetchColleges().then(data => {
      setColleges(data);
      setLoading(false);
    });
  }, []);

  const filteredColleges = useMemo(() =>
    colleges.filter(college =>
      college.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [colleges, searchTerm]
  );

  const handleSelect = (college) => {
    onSelect(college);
    setSearchTerm(college);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <input
        type="text"
        placeholder={loading ? "Loading colleges..." : "Search for your college"}
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          if (!isOpen) setIsOpen(true);
          if (e.target.value !== value) onSelect('');
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className={`appearance-none rounded-md relative block w-full px-3 py-3 bg-gray-900 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm`}
        disabled={loading}
      />
      {isOpen && !loading && (
        <ul className="absolute z-20 w-full bg-gray-800 border border-gray-700 rounded-md mt-1 max-h-60 overflow-y-auto">
          {filteredColleges.length > 0 ? (
            filteredColleges.map(college => (
              <li
                key={college}
                onMouseDown={() => handleSelect(college)}
                className="px-4 py-2 text-white cursor-pointer hover:bg-sky-800 transition-colors duration-200"
              >
                {college}
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-gray-400">No colleges found</li>
          ) }
        </ul>
      )}
    </div>
  );
};

const FileInput = ({ id, name, onChange, label, error }) => {
  const [fileName, setFileName] = useState('No file chosen');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('No file chosen');
    }
    onChange(e);
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-gray-300">{label}</label>
      <div className="flex items-center">
        <label htmlFor={id} className="cursor-pointer bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-l-md border border-gray-700 transition-colors">
          Choose File
        </label>
        <span className="w-full px-3 py-2 bg-gray-900 border border-l-0 border-gray-700 rounded-r-md text-gray-400 truncate text-sm">
          {fileName}
        </span>
        <input id={id} name={name} type="file" className="sr-only" onChange={handleFileChange} />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

const Checkbox = ({ id, name, checked, onChange, label, error }) => (
  <div className="flex items-center">
    <input
      id={id}
      name={name}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-gray-600 rounded bg-gray-800"
    />
    <label htmlFor={id} className="ml-2 block text-sm text-gray-300">
      {label}
    </label>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const PasswordSuggestion = () => (
  <p className="text-xs text-gray-500 mt-2">
    Password must be at least 8 characters long and include at least one capital letter, one number, and one symbol.
  </p>
);


const StudentForm = ({ formData, handleChange, handleSubmit }) => {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First name is required.";
    if (!formData.lastName) newErrors.lastName = "Last name is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.mobile) newErrors.mobile = "Mobile number is required.";
    if (!formData.collegeName) newErrors.collegeName = "College name is required.";
    if (!formData.enrollmentNo) newErrors.enrollmentNo = "Enrollment number is required.";
    if (!formData.course) newErrors.course = "Course is required.";

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Password does not meet the requirements.";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep1()) setStep(prev => prev + 1);
  };
  const prevStep = () => setStep(prev => prev - 1);

  const renderStepIndicator = () => (
    <div className="text-center mb-4">
      <p className="text-sm text-gray-400">Step {step} of 2: <span className="font-semibold text-gray-200">{step === 1 ? "Personal Information" : "Upload Documents"}</span></p>
      <div className="flex mt-2">
        {[1, 2].map(s => <div key={s} className={`flex-1 h-1 rounded-full mx-1 ${step >= s ? 'bg-sky-500' : 'bg-gray-700'}`}></div>)}
      </div>
    </div>
  );

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
      {renderStepIndicator()}
      {step === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
            <InputField id="firstName" name="firstName" type="text" placeholder="First Name" value={formData.firstName} onChange={handleChange} error={errors.firstName} />
            <InputField id="lastName" name="lastName" type="text" placeholder="Last Name" value={formData.lastName} onChange={handleChange} error={errors.lastName} />
            <InputField id="email" name="email" type="email" placeholder="Email address" value={formData.email} onChange={handleChange} error={errors.email} />
            <InputField id="mobile" name="mobile" type="tel" placeholder="Mobile No." value={formData.mobile} onChange={handleChange} error={errors.mobile} />
            <div className="md:col-span-2">
              <InputField id="password" name="password" type="password" placeholder="Create Password" value={formData.password} onChange={handleChange} error={errors.password} />
              <PasswordSuggestion />
            </div>
            <InputField id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <CollegeSelect value={formData.collegeName} onSelect={(college) => handleChange({ target: { name: 'collegeName', value: college } })} />
              <InputField id="enrollmentNo" name="enrollmentNo" type="text" placeholder="Enrollment No." value={formData.enrollmentNo} onChange={handleChange} error={errors.enrollmentNo} />
              <SelectField id="course" name="course" value={formData.course} onChange={handleChange} error={errors.course}>
                <option value="">Select your course</option>
                {courses.map(course => <option key={course} value={course}>{course}</option>)}
              </SelectField>
              <InputField id="yearOfStudy" name="yearOfStudy" type="number" placeholder="Year of Study (e.g., 2)" value={formData.yearOfStudy} onChange={handleChange} error={errors.yearOfStudy} />
            </div>
            <div className="md:col-span-2">
              <InputField id="skills" name="skills" type="text" placeholder="Skills (comma-separated, e.g., React, Node.js)" value={formData.skills} onChange={handleChange} error={errors.skills} />
            </div>
            <div className="md:col-span-2">
              <textarea id="about" name="about" placeholder="Tell us about yourself..." value={formData.about} onChange={handleChange} className={`appearance-none rounded-md relative block w-full px-3 py-3 bg-gray-900 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm`} rows="4"></textarea>
            </div>
          </div>
          <Button onClick={nextStep} fullWidth type="button">Next: Upload Documents</Button>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FileInput id="collegeIdCard" name="collegeIdCard" label="College ID Card Photo" onChange={handleChange} error={errors.collegeIdCard} />
            <FileInput id="lastSemMarksheet" name="lastSemMarksheet" label="Last Sem/Year Marksheet Photo" onChange={handleChange} error={errors.lastSemMarksheet} />
          </div>
          <Checkbox id="terms" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} label="I accept the terms and conditions" error={errors.termsAccepted} />
          <div className="flex gap-4">
            <Button onClick={prevStep} fullWidth variant="secondary" type="button">Previous</Button>
            <Button type="submit" fullWidth disabled={!formData.termsAccepted}>Register</Button>
          </div>
        </div>
      )}
    </form>
  );
};

const AlumniForm = ({ formData, handleChange, handleSubmit }) => {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full name is required.";
    if (!formData.dob) newErrors.dob = "Date of birth is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.mobile) newErrors.mobile = "Mobile number is required.";
    if (!formData.collegeName) newErrors.collegeName = "College name is required.";
    if (!formData.enrollmentNo) newErrors.enrollmentNo = "Enrollment number is required.";
    if (!formData.course) newErrors.course = "Course is required.";
    if (!formData.batchYear) newErrors.batchYear = "Batch year is required.";

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Password does not meet the requirements.";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep1()) setStep(prev => prev + 1);
  };
  const prevStep = () => setStep(prev => prev - 1);

  const renderStepIndicator = () => (
    <div className="text-center mb-4">
      <p className="text-sm text-gray-400">Step {step} of 2: <span className="font-semibold text-gray-200">{step === 1 ? "Personal Information" : "Upload Documents"}</span></p>
      <div className="flex mt-2">
        {[1, 2].map(s => <div key={s} className={`flex-1 h-1 rounded-full mx-1 ${step >= s ? 'bg-sky-500' : 'bg-gray-700'}`}></div>)}
      </div>
    </div>
  );

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
      {renderStepIndicator()}
      {step === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
            <InputField id="fullName" name="fullName" type="text" placeholder="Full Name" value={formData.fullName} onChange={handleChange} error={errors.fullName} />
            <InputField id="dob" name="dob" type="date" placeholder="Date of Birth" value={formData.dob} onChange={handleChange} error={errors.dob} />
            <InputField id="email" name="email" type="email" placeholder="Email address" value={formData.email} onChange={handleChange} error={errors.email} />
            <InputField id="mobile" name="mobile" type="tel" placeholder="Mobile No." value={formData.mobile} onChange={handleChange} error={errors.mobile} />
            <div className="md:col-span-2">
              <InputField id="password" name="password" type="password" placeholder="Create Password" value={formData.password} onChange={handleChange} error={errors.password} />
              <PasswordSuggestion />
            </div>
            <InputField id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <CollegeSelect value={formData.collegeName} onSelect={(college) => handleChange({ target: { name: 'collegeName', value: college } })} />
              <InputField id="enrollmentNo" name="enrollmentNo" type="text" placeholder="Enrollment No." value={formData.enrollmentNo} onChange={handleChange} error={errors.enrollmentNo} />
              <SelectField id="course" name="course" value={formData.course} onChange={handleChange} error={errors.course}>
                <option value="">Select your course</option>
                {courses.map(course => <option key={course} value={course}>{course}</option>)}
              </SelectField>
            </div>
            <InputField id="batchYear" name="batchYear" type="number" placeholder="Batch Year (e.g., 2020)" value={formData.batchYear} onChange={handleChange} error={errors.batchYear} />
          </div>
          <Button onClick={nextStep} fullWidth type="button">Next: Upload Documents</Button>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FileInput id="idCard" name="idCard" label="Institute ID Card Photo" onChange={handleChange} error={errors.idCard} />
            <FileInput id="degree" name="degree" label="Degree Photo" onChange={handleChange} error={errors.degree} />
            <FileInput id="marksheet" name="marksheet" label="Final Year Marksheet Photo" onChange={handleChange} error={errors.marksheet} />
          </div>
          <Checkbox id="terms" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} label="I accept the terms and conditions" error={errors.termsAccepted} />
          <div className="flex gap-4">
            <Button onClick={prevStep} fullWidth variant="secondary" type="button">Previous</Button>
            <Button type="submit" fullWidth disabled={!formData.termsAccepted}>Register</Button>
          </div>
        </div>
      )}
    </form>
  );
};

const InstituteForm = ({ formData, handleChange, handleSubmit }) => {
  const [step, setStep] = useState(1);
  const [otpSent, setOtpSent] = useState({ email: false, mobile: false });
  const [otpVerified, setOtpVerified] = useState({ email: false, mobile: false });
  const [errors, setErrors] = useState({});

  const handleSendOtp = (type) => {
    // Simulate OTP sending
    console.log(`Sending OTP to ${type}: ${formData[type]}`);
    setOtpSent(prev => ({ ...prev, [type]: true }));
    alert(`OTP sent to your ${type} (simulation). Use 123456 to verify.`);
  };

  const handleVerifyOtp = (type) => {
    if (formData[`${type}Otp`] === '123456') {
      setOtpVerified(prev => ({ ...prev, [type]: true }));
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} successfully verified!`);
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  const validateAndNextStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.instituteName) newErrors.instituteName = "Institute name is required.";
      if (!formData.address) newErrors.address = "Address is required.";
      if (!formData.establishmentYear) newErrors.establishmentYear = "Establishment year is required.";
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
      if (!formData.password) {
        newErrors.password = "Password is required.";
      } else if (!passwordRegex.test(formData.password)) {
        newErrors.password = "Password does not meet the requirements.";
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    }
    // Add validations for other steps if needed
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setStep(prev => prev + 1);
  };
  const prevStep = () => setStep(prev => prev - 1);

  const renderStepIndicator = () => {
    const titles = ["Basic Information", "Legal Information", "Representative Information"];
    return (
      <div className="text-center mb-4">
        <p className="text-sm text-gray-400">Step {step} of 3: <span className="font-semibold text-gray-200">{titles[step - 1]}</span></p>
        <div className="flex mt-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 h-1 rounded-full mx-1 ${step >= s ? 'bg-sky-500' : 'bg-gray-700'}`}></div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
      {renderStepIndicator()}
      {step === 1 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white text-center">Step 1: Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
            <div className="md:col-span-2"><InputField id="instituteName" name="instituteName" type="text" placeholder="Full Institute Name" value={formData.instituteName} onChange={handleChange} error={errors.instituteName} /></div>
            <div className="md:col-span-2"><InputField id="address" name="address" type="text" placeholder="Registered Address" value={formData.address} onChange={handleChange} error={errors.address} /></div>
            <div className="md:col-span-2">
              <InputField id="password" name="password" type="password" placeholder="Create Password" value={formData.password} onChange={handleChange} error={errors.password} />
              <PasswordSuggestion />
            </div>
            <InputField id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
            <InputField id="establishmentYear" name="establishmentYear" type="number" placeholder="Year of Establishment (e.g., 2005)" value={formData.establishmentYear} onChange={handleChange} error={errors.establishmentYear} />
            <div />
            <div className="md:col-span-2">
              <div className="flex gap-2">
                <InputField id="email" name="email" type="email" placeholder="Official Institute Email" value={formData.email} onChange={handleChange} error={errors.email} />
                <Button type="button" onClick={() => handleSendOtp('email')} disabled={otpSent.email}>Send OTP</Button>
              </div>
              {otpSent.email && !otpVerified.email && (
                <div className="flex gap-2 mt-4">
                  <InputField id="emailOtp" name="emailOtp" type="text" placeholder="Email OTP" value={formData.emailOtp} onChange={handleChange} />
                  <Button type="button" onClick={() => handleVerifyOtp('email')}>Verify</Button>
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <div className="flex gap-2">
                <InputField id="mobile" name="mobile" type="tel" placeholder="Institute Mobile Number" value={formData.mobile} onChange={handleChange} error={errors.mobile} />
                <Button type="button" onClick={() => handleSendOtp('mobile')} disabled={otpSent.mobile}>Send OTP</Button>
              </div>
              {otpSent.mobile && !otpVerified.mobile && (
                <div className="flex gap-2 mt-4">
                  <InputField id="mobileOtp" name="mobileOtp" type="text" placeholder="Mobile OTP" value={formData.mobileOtp} onChange={handleChange} />
                  <Button type="button" onClick={() => handleVerifyOtp('mobile')}>Verify</Button>
                </div>
              )}
            </div>
          </div>
          <Button onClick={validateAndNextStep} disabled={!otpVerified.email || !otpVerified.mobile} fullWidth type="button">Next: Legal Details</Button>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white text-center">Step 2: Legal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
            <SelectField id="registrationType" name="registrationType" value={formData.registrationType} onChange={handleChange} error={errors.registrationType}>
              <option value="">Select Registration Type</option>
              <option value="society">Society</option>
              <option value="trust">Trust</option>
              <option value="section8">Section 8 Company</option>
            </SelectField>
            <InputField id="registrationNumber" name="registrationNumber" type="text" placeholder="Registration Number" value={formData.registrationNumber} onChange={handleChange} error={errors.registrationNumber} />
            <InputField id="registrationDate" name="registrationDate" type="date" placeholder="Date of Registration" value={formData.registrationDate} onChange={handleChange} error={errors.registrationDate} />
            <InputField id="taxId" name="taxId" type="text" placeholder="PAN/TAN Number" value={formData.taxId} onChange={handleChange} error={errors.taxId} />
            <div className="md:col-span-2"><FileInput id="registrationCertificate" name="registrationCertificate" label="Registration Certificate (PDF/Image)" onChange={handleChange} error={errors.registrationCertificate} /></div>
          </div>
          <div className="flex gap-4">
            <Button onClick={prevStep} fullWidth variant="secondary" type="button">Previous</Button>
            <Button onClick={validateAndNextStep} fullWidth type="button">Next: Representative Details</Button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white text-center">Step 3: Representative Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
            <InputField id="representativeName" name="representativeName" type="text" placeholder="Full Name of Representative" value={formData.representativeName} onChange={handleChange} error={errors.representativeName} />
            <InputField id="designation" name="designation" type="text" placeholder="Your Designation" value={formData.designation} onChange={handleChange} error={errors.designation} />
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <FileInput id="representativeId" name="representativeId" label="Representative's Photo ID (Aadhaar/Passport)" onChange={handleChange} error={errors.representativeId} />
              <FileInput id="authorizationLetter" name="authorizationLetter" label="Authorization Letter (on Institute Letterhead)" onChange={handleChange} error={errors.authorizationLetter} />
            </div>
          </div>
          <div className="flex gap-4">
            <Button onClick={prevStep} fullWidth variant="secondary" type="button">Previous</Button>
            <Button type="submit" fullWidth>Submit Registration</Button>
          </div>
        </div>
      )}
    </form>
  );
};

const initialStudentState = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  mobile: '',
  collegeName: '',
  enrollmentNo: '',
  course: '',
  collegeIdCard: null,
  lastSemMarksheet: null,
  termsAccepted: false,
};

const initialAlumniState = {
  fullName: '',
  dob: '',
  email: '',
  password: '',
  confirmPassword: '',
  mobile: '',
  collegeName: '',
  enrollmentNo: '',
  course: '',
  batchYear: '',
  idCard: null,
  degree: null,
  marksheet: null,
  termsAccepted: false,
};

const initialInstituteState = {
  instituteName: '',
  establishmentYear: '',
  address: '',
  email: '',
  password: '',
  confirmPassword: '',
  emailOtp: '',
  mobile: '',
  mobileOtp: '',
  registrationType: '',
  registrationNumber: '',
  registrationDate: '',
  taxId: '',
  registrationCertificate: null,
  representativeName: '',
  designation: '',
  representativeId: null,
  authorizationLetter: null,
};

const RegisterPage = () => {
  const [userType, setUserType] = useState('student'); // Default to student
  const [formData, setFormData] = useState(initialStudentState);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const initialState = { student: initialStudentState, alumni: initialAlumniState, institute: initialInstituteState };
    setFormData(initialState[userType] || initialStudentState);
  }, [userType]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'checkbox') {
      setFormData(prevState => ({ ...prevState, [name]: checked }));
    } else if (type === 'file') {
      const file = files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prevState => ({ ...prevState, [name]: reader.result }));
        };
        reader.readAsDataURL(file);
      } else {
        setFormData(prevState => ({ ...prevState, [name]: null }));
      }
    } else {
      setFormData(prevState => ({ ...prevState, [name]: value }));
    }
  };

  const handleUserTypeChange = (type) => {
    setUserType(type);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ... (validation logic remains the same)

    try {
      const newUser = await register({ ...formData, role: userType });
      alert(`Registration successful!\n\nYour Unique Login ID is: ${newUser.uniqueId}\n\nPlease save it for future logins.`);
      navigate('/login');
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-68px)] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-black/80">
      <div className="relative max-w-4xl w-full bg-gray-900/50 border border-gray-700 p-8 space-y-8 rounded-xl">
        <BorderBeam size={250} duration={12} delay={9} />

        <div className="relative z-10">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Join Your Nexus
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Register as a Student, Alumni, or Institute.
          </p>
        </div>
        <div className="relative z-10">
          <div className="grid grid-cols-3 gap-2 rounded-lg bg-gray-800 p-1">
            {['Student', 'Alumni', 'Institute'].map(type => (
              <button
                key={type}
                onClick={() => handleUserTypeChange(type.toLowerCase())}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 focus:outline-none ${userType === type.toLowerCase()
                    ? 'bg-sky-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                  }`}
              >
                {type}
              </button>
            ))}
          </div>
          {userType === 'student' && <StudentForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />}
          {userType === 'alumni' && <AlumniForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />}
          {userType === 'institute' && <InstituteForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />}
          <p className="mt-2 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-sky-400 hover:text-sky-300">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;