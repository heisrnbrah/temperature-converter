// Function runs when Convert button is clicked

function convertTemperature(){



    /*
        Finding input box using id

        getElementById()
        = searches an HTML element

        .value
        = gets the value typed by user
    */


    let temperature = Number(
        document.getElementById("temperature").value
    );



    // Getting selected starting unit

    let fromUnit =
    document.getElementById("fromUnit").value;



    // Getting selected ending unit

    let toUnit =
    document.getElementById("toUnit").value;



    // Variable to store final answer

    let result;




    /*
        Checking if user entered a number

        isNaN()
        means:
        Is this NOT a number?
    */

    if(isNaN(temperature)){


        document.getElementById("result").innerHTML =
        "Please enter a value";


        return;

    }





    // If both units are same, no conversion needed

    if(fromUnit === toUnit){


        result = temperature;


    }





    // Celsius to Fahrenheit

    else if(
        fromUnit === "celsius" &&
        toUnit === "fahrenheit"
    ){


        result = (temperature * 9/5) + 32;


    }





    // Celsius to Kelvin

    else if(
        fromUnit === "celsius" &&
        toUnit === "kelvin"
    ){


        result = temperature + 273.15;


    }





    // Fahrenheit to Celsius

    else if(
        fromUnit === "fahrenheit" &&
        toUnit === "celsius"
    ){


        result = (temperature - 32) * 5/9;


    }





    // Fahrenheit to Kelvin

    else if(
        fromUnit === "fahrenheit" &&
        toUnit === "kelvin"
    ){


        result =
        ((temperature - 32) * 5/9) + 273.15;


    }





    // Kelvin to Celsius

    else if(
        fromUnit === "kelvin" &&
        toUnit === "celsius"
    ){


        result = temperature - 273.15;


    }





    // Kelvin to Fahrenheit

    else if(
        fromUnit === "kelvin" &&
        toUnit === "fahrenheit"
    ){


        result =
        ((temperature - 273.15) * 9/5) + 32;


    }





    /*
        Showing result on webpage

        innerHTML
        = changes content inside HTML element

    */


    document.getElementById("result").innerHTML =

    result.toFixed(2) + " °";


}