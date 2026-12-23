#include <iostream>
#include <string>
using namespace std;

// Base Class
class Employee
{
protected:
    int employeeID;
    string employeeName;
    string department;
    string designation;
    float salary;

public:
    void getEmployeeData()
    {
        cout << "\nEnter Employee ID: ";
        cin >> employeeID;

        cin.ignore();

        cout << "Enter Employee Name: ";
        getline(cin, employeeName);

        cout << "Enter Department: ";
        getline(cin, department);

        cout << "Enter Current Designation: ";
        getline(cin, designation);

        cout << "Enter Current Salary: ";
        cin >> salary;
    }
};

// Derived Class
class Promotion : public Employee
{
private:
    string previousDesignation;
    string newDesignation;
    string promotionDate;
    float revisedSalary;

public:

    void getPromotionData()
    {
        previousDesignation = designation;

        cin.ignore();

        cout << "Enter New Designation: ";
        getline(cin, newDesignation);

        cout << "Enter Promotion Date: ";
        getline(cin, promotionDate);

        cout << "Enter Revised Salary: ";
        cin >> revisedSalary;
    }

    void displayPromotionData()
    {
        cout << "\n========================================";
        cout << "\n     EMPLOYEE PROMOTION DETAILS";
        cout << "\n========================================";

        cout << "\nEmployee ID          : " << employeeID;
        cout << "\nEmployee Name        : " << employeeName;
        cout << "\nDepartment           : " << department;
        cout << "\nPrevious Designation : " << previousDesignation;
        cout << "\nNew Designation      : " << newDesignation;
        cout << "\nOld Salary           : " << salary;
        cout << "\nRevised Salary       : " << revisedSalary;
        cout << "\nPromotion Date       : " << promotionDate;

        cout << "\n========================================\n";
    }
};

int main()
{
    int n;

    cout << "========================================\n";
    cout << " EMPLOYEE PROMOTION MANAGEMENT SYSTEM\n";
    cout << "========================================\n";

    cout << "\nEnter number of employees: ";
    cin >> n;

    Promotion emp[50];

    for (int i = 0; i < n; i++)
    {
        cout << "\n----------------------------------------";
        cout << "\nEnter details of Employee " << i + 1;
        cout << "\n----------------------------------------\n";

        emp[i].getEmployeeData();
        emp[i].getPromotionData();
    }

    cout << "\n\n******** PROMOTION HISTORY ********\n";

    for (int i = 0; i < n; i++)
    {
        emp[i].displayPromotionData();
    }

    cout << "\nProgram completed successfully.\n";

    return 0;
}
