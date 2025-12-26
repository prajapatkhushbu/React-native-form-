import { useState } from "react";
import { TextInput, View, StyleSheet, TouchableOpacity,Text } from "react-native";

const App = () => {
  const[displayValue,setDisplayValue]= useState("")

  const callculator = ()=>{
    // 🟢 remove leading zeros to stop octal error
    const safe = displayValue.replace(/\b0+([0-9]+)/g, '$1');

    const d = eval(safe);
    console.log(d, typeof(d))
    setDisplayValue(d.toString())
  }

  return (
    <View style={styles.wrapper}>

      <Text style={styles.heading}>callculator</Text>
      <TextInput  value={displayValue}   style={styles.display} />
      
      {/* FIRST ROW 7 8 9 + */}
      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"7")}}
        style ={styles.btn}>
          <Text style={styles.btnText}>7</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"8")}}
        style ={styles.btn}>
          <Text style={styles.btnText}>8</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"9")}}
        style ={styles.btn}>
          <Text style={styles.btnText}>9</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"+")}}
         style ={styles.btn}>
          <Text style={styles.btnText}>+</Text></TouchableOpacity>
      </View>


      {/* SECOND ROW 4 5 6 - */}
      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"4")}}
        style ={styles.btn}>
          <Text style={styles.btnText}>4</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"5")}}
        style ={styles.btn}>
          <Text style={styles.btnText} >5</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"6")}}
        style ={styles.btn}>
          <Text style={styles.btnText} >6</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"-")}}
         style ={styles.btn}>
          <Text style={styles.btnText} >-</Text></TouchableOpacity>
      </View>


      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"1")}}
        style ={styles.btn}>
          <Text style={styles.btnText}>1</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"2")}}
        style ={styles.btn}>
          <Text style={styles.btnText} >2</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"3")}}
        style ={styles.btn}>
          <Text style={styles.btnText} >3</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"*")}}
         style ={styles.btn}>
          <Text style={styles.btnText} >x</Text></TouchableOpacity>
      </View>
    
    
      <View style={styles.btnWrapper}>
        {/* 🟢 clear safely */}
        <TouchableOpacity onPress={()=>{setDisplayValue("")}}
        style ={styles.btn}>
          <Text style={styles.btnText}>c</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"0")}}
        style ={styles.btn}>
          <Text style={styles.btnText} >0</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+".")}}
        style ={styles.btn}>
          <Text style={styles.btnText} >.</Text></TouchableOpacity>

        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue+"/")}}
         style ={styles.btn}>
          <Text style={styles.btnText} >/</Text></TouchableOpacity>
      </View>


      <View style={styles.btnWrapper}>
        {/* 🟢 correct function call */}
        <TouchableOpacity 
          onPress={callculator} 
          style ={[styles.btn,{width:'100%',backgroundColor:'red'}]}>
          <Text style={[styles.btnText,{color:'white'}]}>=</Text>
        </TouchableOpacity>
      </View>
    
    
    </View>

  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    padding: 10,
    backgroundColor: "#eee",
    
  },
  display: {
    width: "100%",
    backgroundColor: "white",
    height: 100,
    borderRadius: 12,
    textAlign: "right",
    fontSize: 28,
    padding: 12
  },
  btn:{
    height: 80,
    width: 80,
    backgroundColor:"white",
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10
  },
  btnWrapper:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  btnText:{
    fontSize: 18
  },
  heading:{
    fontSize: 18,
    color : "red",
    alignSelf:'center',
    padding: 10
  }
});

export default App;
