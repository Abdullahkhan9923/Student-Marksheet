var reg = +prompt("Enter Registeration Number")
if (reg.length==0){
    alert("Please enter your Registeration Number")
}
else if(isNaN(reg)){
    alert("Enter your correct Registeration Number")
}
else{

    var roll = +prompt("Enter your Roll Number") ;

    if (roll.length==0){

        alert("Enter your Roll Number")
    }
    else if(isNaN(roll)){
        alert("Enter a valid Roll Number")
    }
    else{
        var namee = prompt("Enter your Name")
    
        if(namee.length==0){
            alert("Enter your Name")
        }
        else if(!isNaN(namee)){
            alert("Enter your name")
        }
        
        else{
            var fName = prompt("Enter your Father Name")
            if (fName.length==0){
                alert("Enter your Father Name")
            }
            else if (!isNaN(fName)){
                alert("Enter your Father Name")
            }
            else{
                var DOB = prompt("Enter your Date of Birth")
                if (DOB.length==0){
                    alert("Enter your Date of Birth")
                }
                else if(!/^\d{2}[-/]\d{2}[-/]\d{4}$/.test(DOB)){
                    alert("Please enter a valid date format (dd-mm-yyyy or dd/mm/yyyy)")
                }
                else{
                    var institute = prompt("Enter your Institute Name ")
                    if(institute.length==0){
                        alert("Enter your Institute Name")
                    }
                    else if (!isNaN(institute)){
                        alert("Enter your Institute Name ")
                    }
                    else {
                        var examCenter = prompt("Enter your Exam Center")
                        if (examCenter.length==0){
                            alert("Enter your Exam Center")
                        }
                        else if (!isNaN(examCenter)){
                            alert("Enter your Exam Center")
                        }
                        else {
                            var clas = +prompt("Enter your Class")
                            if (clas.length==0){
                                alert("Enter your Class")
                            }
                            else if (isNaN(clas)){
                                alert(" please Enter your Class")
                            }
                            else{
                                var Math = +prompt("Enter your Math Marks")
                                if(Math.length==0){
                                    alert("Enter your Math Marks")
                                }
                                else if (isNaN(Math)){
                                    alert("Please Enter valid Marks")
                                }
                                else if (Math>100 || Math<=0){
                                    alert("Please Enter valid Marks")
                                }
                                else {
                                    var Physics = +prompt("Enter your Physics Marks")
                                if(Physics.length==0){
                                    alert("Enter your Physics Marks")
                                }
                                else if (isNaN(Physics)){
                                    alert("Please Enter valid Marks")
                                }
                                else if (Physics>100 || Physics<=0){
                                    alert("Please Enter valid Marks")
                                }
                                else {
                                    var Chemistry = +prompt("Enter your Chemistry Marks")
                                if(Chemistry.length==0){
                                    alert("Enter your Chemistry Marks")
                                }
                                else if (isNaN(Chemistry)){
                                    alert("Please Enter valid Marks")
                                }
                                else if (Chemistry>100 || Chemistry<=0){
                                    alert("Please Enter valid Marks")
                                }
                                else {
                                    var urdu= +prompt("Enter your Urdu Marks")
                                if(urdu.length==0){
                                    alert("Enter your Urdu Marks")
                                }
                                else if (isNaN(urdu)){
                                    alert("Please Enter valid Marks")
                                }
                                else if (urdu>100 || urdu<=0){
                                    alert("Please Enter valid Marks")
                                }
                                else{
                                    var English = +prompt("Enter your English Marks")
                                if(English.length==0){
                                    alert("Enter your English Marks")
                                }
                                else if (isNaN(English)){
                                    alert("Please Enter valid Marks")
                                }
                                else if (English>100 || English<=0){
                                    alert("Please Enter valid Marks")
                                }
                                else{
                                    var PS = +prompt("Enter your Pakistan Studies Marks")
                                if(PS.length==0){
                                    alert("Enter your Pakistan Studies Marks")
                                }
                                else if (isNaN(PS)){
                                    alert("Please Enter valid Marks")
                                }
                                else if (PS>100 || PS<=0){
                                    alert("Please Enter valid Marks")
                                }
                                else{
                                 
                                    var obtain = PS+Physics +English +Math+Chemistry+urdu
                                    var percent = (obtain/600)*100
                                    
                                }
                                }
                                }
                                    
                                }
                                }
                                }
                            }

                        }
                    }
                }
            }
        }
    }
}

 
var grade 
if (percent>=90) {grade="A+"}
        else if (percent>=80) {grade="A"}
        else if (percent>=70) {grade="B"}
        else if (percent>=60) {grade="C"}
        else if (percent>=50) {grade="D"}
        else  {grade="F"}


        document.writeln(`
               <div  style="border: 1px solid grey; width: 70%;" class="container mt-3">

<div class="row row1">
    <div class="col col-8">

        <h2 style="color: #0a9d76 !important;" class="text-center heading mt-3 mb-1 ">Federal Board of Intermediate and Secondary Education (FBISE)</h2>

    </div>
</div>
<div class="row row1">
    <div class="col col-8">

        <h4 style="color: #a8a5a5;" class="text-center   mb-4 ">Result of annual 2025</h4>

    </div>
</div>

<div class="row row1 ">
<div class="col-6">
    <h6 class="text1" style="color: #0a9d76 !important;">REG#/ROLL#NO</h6>
</div>
<div class="col-4 ">
    <p>${reg} | ${roll}</p>
</div>
<hr style="margin-top: -10px; width: 82%; ">

</div>
<div class="row row1 ">
<div class="col-6">
    <h6 class="text1" style="color: #0a9d76 !important;">NAME</h6>
</div>
<div class="col-4 ">
    <p>${namee}</p>
</div>
<hr style="margin-top: -8px; width: 82%; ">

</div>
<div class="row row1 ">
<div class="col-6">
    <h6 class="text1" style="color: #0a9d76 !important;">FATHER NAME</h6>
</div>
<div class="col-4 ">
    <p>${fName}</p>
</div>
<hr style="margin-top: -10px; width: 82%; ">

</div>
<div class="row row1 ">
<div class="col-6">
    <h6 class="text1" style="color: #0a9d76 !important;">DATE OF BIRTH</h6>
</div>
<div class="col-4 ">
    <p>${DOB}</p>
</div>
<hr style="margin-top: -10px; width: 82%; ">

</div>
<div class="row row1 ">
<div class="col-6">
    <h6 class="text1" style="color: #0a9d76 !important;">INSTITUTE</h6>
</div>
<div class="col-4 ">
    <p>${institute}</p>
</div>
<hr style="margin-top: -10px; width: 82%; ">

</div>
<div class="row row1 ">
<div class="col-6">
    <h6 style="color: #0a9d76 !important;" class="text1">EXAM CENTER</h6>
</div>
<div class="col-4 ">
    <p>${examCenter}</p>
</div>
<hr style="margin-top: -10px; width: 82%; ">

</div>
<div class="row row1 ">
<div class="col-6">
    <h6 style="color: #0a9d76 !important;" class="text1">CLASS</h6>
</div>
<div class="col-4 ">
    <p>${clas}th</p>
</div>
<hr style="margin-top: -10px; width: 82%; ">

</div>


<div class="row row1">
    <div style="width: 83% !important;" class="col-10 ">
        <table  class="table table-bordered">
  
   <tr>
    <td colspan="3" style="color: #0a9d76 !important; border: 1px solid #0a9d76;" class=" TR-H text-center">SUBJECT</td>
    <td colspan="3" class="TR-H text-center" style="color: #0a9d76 !important; border: 1px solid #0a9d76;">TOTAL MARKS</td>
    <td colspan="3" class=" TR-H text-center" style="color: #0a9d76 !important; border: 1px solid #0a9d76;">OBTAINED MARKS</td>
   </tr>
   <tr>
    <td colspan="3" class="TR-H text-center" style="color: #0a9d76 !important;">MATH</td>
    <td colspan="3" class="text-center">100</td>
    <td colspan="3" class="text-center">${Math}</td>
   </tr>
   
   <tr>
    <td colspan="3" class="text-center TR-H" style="color: #0a9d76 !important;">PHYSICS</td>
    <td colspan="3" class="text-center">100</td>
    <td colspan="3" class="text-center">${Physics}</td>
   </tr>
   
   <tr>
    <td colspan="3" style="color: #0a9d76 !important;" class="text-center TR-H">CHEMISTRY</td>
    <td colspan="3" class="text-center">100</td>
    <td colspan="3" class="text-center">${Chemistry}</td>
   </tr>
   
   <tr>
    <td colspan="3" style="color: #0a9d76 !important;" class="text-center TR-H">URDU</td>
    <td colspan="3" class="text-center">100</td>
    <td colspan="3" class="text-center">${urdu}</td>
   </tr>
   
   <tr>
    <td colspan="3" style="color: #0a9d76 !important;" class="text-center TR-H ">ENGLISH</td>
    <td colspan="3" class="text-center">100</td>
    <td colspan="3" class="text-center">${English}</td>
   </tr>
   
   <tr>
    <td colspan="3" style="color: #0a9d76 !important;" class="text-center TR-H">PAKSITAN STUDIES</td>
    <td colspan="3" class="text-center">100</td>
    <td colspan="3" class="text-center">${PS}</td>
   </tr>
   <tr>
    <td colspan="3" style="color: #0a9d76 !important;" class="text-center TR-H">TOTAL</td>
    <td colspan="3" class="text-center">600</td>
    <td colspan="3" class="text-center">${obtain}</td>
   </tr>

<tr>
    <td class="text-center TR-H" style="color: #0a9d76 !important;" colspan="4.5">PERCENTAGE</td>
    <td class="text-center " colspan="4.5">${percent}</td>
</tr>
<tr>
    <td class="text-center TR-H" style="color: #0a9d76 !important;" colspan="4.5">GRADE</td>
    <td class="text-center " colspan="4.5">${grade}</td>
</tr>


</table>

<div class="row mb-5" ></div>
    </div>
    
<div class="row mb-5" ></div>
    </div>
</div>



    </div>


            `)