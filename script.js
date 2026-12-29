function convertTemperature(){


    let temperature = Number(
        document.getElementById("temperature").value
    );


    let fromUnit = document.getElementById("fromUnit").value;

    let toUnit = document.getElementById("toUnit").value;


    let result;



    if(isNaN(temperature)){

        document.getElementById("result").innerHTML =
        "Please enter a value";

        return;

    }



    if(fromUnit === toUnit){

        result = temperature;

    }



    // Celsius conversions

    else if(fromUnit === "celsius" && toUnit === "fahrenheit"){

        result = (temperature * 9/5) + 32;

    }


    else if(fromUnit === "celsius" && toUnit === "kelvin"){

        result = temperature + 273.15;

    }



    // Fahrenheit conversions

    else if(fromUnit === "fahrenheit" && toUnit === "celsius"){

        result = (temperature - 32) * 5/9;

    }


    else if(fromUnit === "fahrenheit" && toUnit === "kelvin"){

        result = ((temperature - 32) * 5/9) + 273.15;

    }



    // Kelvin conversions

    else if(fromUnit === "kelvin" && toUnit === "celsius"){

        result = temperature - 273.15;

    }


    else if(fromUnit === "kelvin" && toUnit === "fahrenheit"){

        result = ((temperature - 273.15) * 9/5) + 32;

    }



    // Display result with correct unit

    document.getElementById("result").innerHTML =
    result.toFixed(2) + " " + getUnitSymbol(toUnit);


}



// Function to show unit symbol

function getUnitSymbol(unit){

    if(unit === "celsius"){

        return "°C";

    }

    else if(unit === "fahrenheit"){

        return "°F";

    }

    else if(unit === "kelvin"){

        return "K";

    }

}
