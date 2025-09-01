
// import logo from './logo.svg';


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Registration Form</h1>
        <form action="/submit" method="post">
          <label htmlFor="firstName">First Name</label><br />
          <input type="text" id="firstName" name="firstName" required /><br />

          <label htmlFor="lastName">Last Name</label><br />
          <input type="text" id="lastName" name="lastName" required /><br /><br />

          <label htmlFor="email">Enter Your Email Address</label><br />
          <input type="email" id="email" name="email" required /><br /><br />

          <label htmlFor="date">Enter today's date</label><br />
          <input type="date" id="date" name="date" required /><br /><br />

          <label htmlFor="mobile">Enter your mobile number</label><br />
          <input type="tel" id="mobile" name="mobile" pattern="[0-9]{10}" required /><br /><br />

          <label htmlFor="aadhar">Enter your Aadhar Number</label><br />
          <input
            type="text"
            id="aadhar"
            name="aadhar"
            pattern="\d{12}"
            title="Enter 12-digit Aadhar number"
            required
          /><br /><br />

          <label htmlFor="password">Enter your password</label><br />
          <input type="password" id="password" name="password" required /><br /><br />

          <label htmlFor="confirmPassword">Confirm password</label><br />
          <input type="password" id="confirmPassword" name="confirmPassword" required /><br /><br />

          <label>Enter your gender</label><br />
          <input type="radio" id="male" name="gender" value="Male" required />
          <label htmlFor="male">Male</label><br />

          <input type="radio" id="female" name="gender" value="Female" />
          <label htmlFor="female">Female</label><br />

          <input type="radio" id="other" name="gender" value="Other" />
          <label htmlFor="other">Other</label><br /><br />

          <label>Type of Account</label><br />
          <input type="checkbox" id="savings" name="accountType" value="Savings Account" />
          <label htmlFor="savings">Savings Account</label><br />

          <input type="checkbox" id="fixed" name="accountType" value="Fixed Deposit" />
          <label htmlFor="fixed">Fixed Deposit</label><br />

          <input type="checkbox" id="loan" name="accountType" value="Loan" />
          <label htmlFor="loan">Loan</label><br /><br />

          <input type="submit" value="Submit" />
          <input type="reset" value="Reset" />
        </form>
      </header>
    </div>
  );
}

export default App;

