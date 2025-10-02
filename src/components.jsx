import {useState, Fragment} from 'react';
import disableButtons from './buttons-handler.js';
import './components.css';


function General({className, onFullNameChange, onEmailChange, onNumberChange, fullName, email, phone}) {
  return (
    // we can use map function instead of hard coding all this inputs and labels
    <div className={className}>
      <div>
        <h2>General Info: </h2>
        <label htmlFor="name">Full Name: </label>
        <input type="text" id="name" value={fullName}  onChange={onFullNameChange}  />
      </div>
      <div>
        <label htmlFor="email">Email: </label>
        <input type="email" id="email" value={email} onChange={onEmailChange} />
      </div>
      <div>
        <label htmlFor="phone">Phone: </label>
        <input type="number" id="phone" value={phone} onChange={onNumberChange}/>
      </div>
    </div>
  )
}

function Education({className, onNameChange, onCourseChange, onDateChange, name, course, date}) {
  return (
        // we can use map function instead of hard coding all this inputs and labels
    <div className={className}>
      <h2>Educational Info: </h2>
      <div>
        <label htmlFor="school-name" >School Name: </label>
        <input type="text" id="school-name" onChange={onNameChange} value={name}/>
      </div>
      <div>
        <label htmlFor="course-title">Course: </label>
        <input type="text" id="course-title" onChange={onCourseChange} value={course}/>
      </div>
      <div>
        <label htmlFor="completion-date">Date of Complition: </label>
        <input type="date" id="completion-date" onChange={onDateChange} value={date}/>
      </div>
    </div>
  ) 
}

function PracticalExperience({className, onCompanyNameChange, onPositionChange, onResponsibilityChange, onStartDateChange, onEndDateChange, companyName, position, responsibility, startDate, endDate}) {

  return (
    // we can use map function instead of hard coding all this inputs and labels
    <div className={className}>
      <h2>Professional Experience Info: </h2>
      <div>
        <label htmlFor="company-name">Company Name: </label>
        <input type="text" id="company-name" onChange={onCompanyNameChange} value={companyName} />
      </div>
      <div>
        <label htmlFor="position">Position: </label>
        <input type="text" if="position" onChange={onPositionChange} value={position}/>
      </div>
      <div>
        <label htmlFor="responsibility">Responsibility: </label>
        <input type="text" id="responsibility" onChange={onResponsibilityChange} value={responsibility} />
      </div>
      <div>
        <label htmlFor="start-date">Start Date: </label>
        <input type="date" id="start-date" onChange={onStartDateChange} value={startDate} />
      </div>
      <div>
        <label htmlFor="end-date">End Date: </label>
        <input type="date" id="end-date" onChange={onEndDateChange} value={endDate}/>
      </div>
    </div>
  )
}

function Section({children, className}) {
  return (
    <section className={className}>
      {children}
    </section>
  )
}


export default function App() {
  const [fieldValues, setFieldValues] = useState([]);

  return (
    <div className="container">
      <Form 
        onFieldValuesChange={setFieldValues}
      />
      <Render 
        generalValues={fieldValues[0]} // need to group keys (like general, education, practical experince ) and value (their each fild elememts calues) so that they all are in sync
        educationValues={fieldValues[1]}
        experienceValues={fieldValues[2]}
      />
    </div>
  )
}




function Form({onFieldValuesChange}) {
  //general
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');

  function handleFullName(e) {
    setFullName(e.target.value);
  }
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handleNumber(e) {
    setNumber(e.target.value);
  }

  // education 
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [date, setDate] = useState('');

  function handleName(e) {
    setName(e.target.value);
  }
  function handleCourse(e) {
    setCourse(e.target.value);
  }
  function handleDate(e) {
    setDate(e.target.value);
  }

  //practical experience
  const [companyName, setCompanyName] = useState('');
  const [position, setPosition] = useState('');
  const [responsibility, setResponsibility] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  function handleCompanyName(e) {
    setCompanyName(e.target.value);
  }
  function handlePosition(e) {
    setPosition(e.target.value);
  }
  function handleResponsibility(e) {
    setResponsibility(e.target.value);
  }
  function handleStartDate(e) {
    setStartDate(e.target.value)
  }
  function handleEndDate(e) {
    setEndDate(e.target.value);
  }

 // parent
  const [value, setValue] = useState("Submit");

  function handleSubmit(e) {    
    if(value === "Submit") {

      setValue("Edit");

      const generalValues = [fullName, email, number];
      const educationValues = [name, date, course];
      const experienceValues = [companyName, position, responsibility, startDate, endDate];

      onFieldValuesChange([generalValues, educationValues, experienceValues]);
    }
    else setValue("Submit");
    disableButtons();
  }
  
  return (
    <div className="form-container">
      <form onSubmit={(e) => e.preventDefault()}>
        <Section className="general">
          <General
          className = "generalSection section"
          onFullNameChange={handleFullName}
          onEmailChange={handleEmail}
          onNumberChange={handleNumber}
          fullName={fullName}
          email={email}
          phone={number}
          />
        </Section>
        <Section className="education">
          <Education
          className="educationSection section"
          onNameChange={handleName}
          onCourseChange={handleCourse}
          onDateChange={handleDate}
          name={name}
          date={date}
          course={course}
          ></Education>
        </Section>
        <Section className="pracExp">
          <PracticalExperience
          className="practicalSection section"
          onCompanyNameChange={handleCompanyName}
          onPositionChange={handlePosition}
          onResponsibilityChange={handleResponsibility}
          onStartDateChange={handleStartDate}
          onEndDateChange= {handleEndDate}
          name={companyName}
          position={position}
          responsibility={responsibility}
          startDate={startDate}
          endDate={endDate}
          />
        </Section>
        <button id={value} onClick={handleSubmit}>{value}</button>
      </form>
    </div>
  )
}

// rendering cv 

function List({fieldKeys = [], fieldValues = []}) {
    let index = -1;
    return (
        <>
        {
          fieldKeys.map((key) => {
              index +=1;
              return (
                <Fragment key={index}>
                  <li><b>{key}: </b> {fieldValues[index]}</li>
                </Fragment>
              )
          })
        }
        </>
    )
}



function Category({category, fieldValues, fieldKeys}) {
  return (
      <section>
          <h2>{category}</h2>
          <ul>
              <List
              fieldValues={fieldValues}
              fieldKeys={fieldKeys}
              />
          </ul>
      </section>
  )
}


function Render({generalValues, educationValues, experienceValues}) {
  return(
    // should create an object to store all this values to this component. makes things easier in the future in  case there is an increase in the number of fields in a category
      <div className="cv-container">
          <h1>My CV Resume</h1>
          <Category 
            category="General" 
            className="general" 
            fieldValues={generalValues}
            fieldKeys={["Full Name: ", "Email: ", "Phone: "]}  
          />
          <Category 
            category="Educational Qualification: " 
            className="education" 
            fieldValues={educationValues}
            fieldKeys={["School Name: ", "Course: ", "Completion Year: "]}
          />
          <Category 
            category="Experience: " 
            className="pracExp" 
            fieldValues={experienceValues}
            fieldKeys={["Company Name: ", "Position: ", "Responsibility: ", "Start Date: ", "End Date: "]}
          />
      </div>
  )
}

