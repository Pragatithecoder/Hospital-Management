# Hospital Appointment Booking System

This is a complete full-stack project using **ASP.NET Core Web API** and **Angular**.

## 📂 Project Structure
- **/Backend**: ASP.NET Core Web API (.NET 8)
- **/Frontend**: Angular 17+ Client

## 🛠️ Backend Setup (Visual Studio)
1. Open `HospitalAppointmentSystem.sln` in Visual Studio.
2. Ensure you have the **.NET 8 SDK** installed.
3. Open `appsettings.json` and update the `DefaultConnection` string if you are using a specific SQL Server instance.
4. Open the **Package Manager Console** and run:
   ```powershell
   Add-Migration InitialCreate
   Update-Database
   ```
5. Press **F5** or click **Start** to run the API. It will run on `http://localhost:5000` (or the port configured in your launchSettings).

## 🛠️ Frontend Setup (VS Code / Terminal)
1. Navigate to the `Frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Angular application:
   ```bash
   npm start
   ```
4. Open `http://localhost:4200` in your browser.

## 🔑 Authentication
- The system uses **JWT Authentication**.
- Tokens are stored in the browser's `localStorage`.
- The `ApiService` automatically includes the token in the `Authorization` header for protected requests.

## ✅ Functional Requirements Met
- **User Registration & Login**: Patients and Admins can create accounts.
- **Doctor Management**: Admins can add new doctors.
- **Booking**: Patients can select a doctor, date, and time.
- **Conflict Prevention**: The backend checks for existing appointments before saving a new one.
- **History**: Patients see their own appointments; Admins see all appointments.
