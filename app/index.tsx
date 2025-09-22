import React, { useState } from 'react';

import { Picker } from "@react-native-picker/picker";
import { Linking, Switch, Text, TextInput, View } from "react-native";
export default function AuthForm() {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <Text
      >Login</Text>
      <TextInput
          placeholder="EMAIL"
      />
      <TextInput
          placeholder="PASSWORD"
          secureTextEntry={true}
      />
      <Text
      onPress={() => {
        return Linking.openURL("https.url.com")
      }}
      >Forgot Password?</Text>
      <Picker>
        <Picker.Item label="Student" value="student" />
        <Picker.Item label="Teacher" value="teacher" />
      </Picker>
      <Switch
          trackColor={{false: '#767577', true: '#81b0ff'}}
          thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
          onValueChange={toggleSwitch}
          value={isEnabled}
      >Remember Me</Switch>
    </View>
  );
}


