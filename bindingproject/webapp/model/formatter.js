sap.ui.define([], () => {
	"use strict";

	return {
		// checkempSalary: function(sValue){
        //     var empSalary = Number(sValue);
        //     if(empSalary>30000){
        //            return "Success"
        //     }else{
        //           return "Error";
        //     }
        // },


        // checkempAge: function(sValue){
        //     var empAge = Number(sValue);
        //     if(empAge<18){
        //         return "Success"
        //     }else{
        //         return "Error";
        //     }
        // }





        checkVoteEligibility: function(sValue){
            var checkElg = Number(sValue);
              if(checkElg > 18){
                    return "Eligible for Vote";
              }else{
                    return "Not eligible for Vote";
              }
        }
	};
});