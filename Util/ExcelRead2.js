const XLSX =require('xlsx')       
function getdata(sheetname,row,column){                            //to specify the location
    const workbook=XLSX.readFile('TestData/Untitled spreadsheet.xlsx')    // for path
    const worksheet = workbook.Sheets[sheetname]                  // fetching sheet name
    const cellvalue=XLSX.utils.encode_cell({               //encode_cell -- for fetching all datas inclusing rows and columns
        r:row-1,                                       //row-1 -- ( 2,1) 2-1=1,1-1=0 .. so it will be (1,0) in excel the index value will start from  0,1,2,3,... so the exact position 1,0 means 'standard_user' 
        c:column-1
    })
    const data=worksheet[cellvalue]                        // all details are assigninged to data variable
    return data ? data.v : undefined               // condition added for returning cellvalue  or undefined... '.v' used for fetching data ..if data is missing the 'undefined ' will return 

}  
module.exports={getdata} 