const connToken = "90935041|-31949247234793186|90903858";
const dbName = "School-DB";
const relationName = "student-TABLE";

let recordNumber = "";

// reset form..

function resetForm() {
    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

    $("#rollNo").prop("disabled", false);

    $("#saveBtn").prop("disabled", true);
    $("#updateBtn").prop("disabled", true);

    $("#rollNo").focus();
}

// check roll no..

function checkRollNo() {
    let rollNo = $("#rollNo").val();

    if (rollNo == "") {
        return;
    }

    let jsonObj = {
        Roll_No: rollNo
    };

    let request = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relationName,
        JSON.stringify(jsonObj)
    );

    jQuery.ajaxSetup({ async: false });

    let result = executeCommandAtGivenBaseUrl(
        request,
        "http://api.login2explore.com:5577","/api/irl"
    );

    jQuery.ajaxSetup({ async: true });

    let data = JSON.parse(result.data);

    if (data.rec_no == undefined) {
        $("#saveBtn").prop("disabled", false);

        $("#fullName").focus();

    } else {
        recordNumber = data.rec_no;

        let record = JSON.parse(data.record);

        $("#fullName").val(record.Full_Name);
        $("#studentClass").val(record.Class);
        $("#birthDate").val(record.Birth_Date);
        $("#address").val(record.Address);
        $("#enrollmentDate").val(record.Enrollment_Date);

        $("#rollNo").prop("disabled", true);

        $("#updateBtn").prop("disabled", false);

    }
}

// save student..

function saveStudent() {
    let jsonObj = {
        Roll_No: $("#rollNo").val(),
        Full_Name: $("#fullName").val(),
        Class: $("#studentClass").val(),
        Birth_Date: $("#birthDate").val(),
        Address: $("#address").val(),
        Enrollment_Date: $("#enrollmentDate").val()
    };

    let request = createPUTRequest(
        connToken,
        JSON.stringify(jsonObj),
        dbName,
        relationName
    );

    jQuery.ajaxSetup({ async: false });

    let result = executeCommandAtGivenBaseUrl(
    request,
    "http://api.login2explore.com:5577",
    "/api/iml"
);

console.log(result);

    jQuery.ajaxSetup({ async: true });

    alert("Student Saved Successfully");

    resetForm();
}

// update student..

function updateStudent() {
    let jsonObj = {
        Roll_No: $("#rollNo").val(),
        Full_Name: $("#fullName").val(),
        Class: $("#studentClass").val(),
        Birth_Date: $("#birthDate").val(),
        Address: $("#address").val(),
        Enrollment_Date: $("#enrollmentDate").val()
    };

    let request = createUPDATERecordRequest(
        connToken,
        JSON.stringify(jsonObj),
        dbName,
        relationName,
        recordNumber
    );

    jQuery.ajaxSetup({ async: false });

    let result = executeCommandAtGivenBaseUrl(
    request,
    "http://api.login2explore.com:5577",
    "/api/iml"
);

console.log(result);

    jQuery.ajaxSetup({ async: true });

    alert("Student Updated Successfully");

    resetForm();
}

// events

// $("#rollNo").blur(function () {
//     checkRollNo();
// });

// $("#saveBtn").click(function () {
//     saveStudent();
// });

// $("#updateBtn").click(function () {
//     updateStudent();
// });

// $("#resetBtn").click(function () {
//     resetForm();
// });

// resetForm();