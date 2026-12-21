import xlsx from 'xlsx'
export class ExcelfileUtils{
    static getExcelData(FilePath:string,sheetName:string)
    {
        try {
           //get path of file into WB
           const workbook = xlsx.readFile(FilePath)
           //get sheet
           const sheet = workbook.Sheets[sheetName]
           const jsondata = xlsx.utils.sheet_to_json(sheet)
           return jsondata
        } catch (error) {

        }
    }
} 