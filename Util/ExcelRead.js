const XLSX =require('xlsx')        //to importing the libraries of xlsx/excel file
function getdata(){       //getdata function created 
    const workbook=XLSX.readFile('TestData/Untitled spreadsheet.xlsx')    // read file -- file from xlsx library . and path is also added 
    const worksheet = workbook.Sheets['Loginpage']                       // sheet is sinside the workbook that way we aded workbook.sheet.. if we have multiple sheets first we have to add a variabel under getdata .then the name     
    const data=XLSX.utils.sheet_to_json(worksheet)         // convert the worksheet data into json file.. 
    return data
}
module.exports={getdata } // to export getdata function for using in another files