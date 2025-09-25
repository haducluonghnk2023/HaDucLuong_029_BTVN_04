import Excersice01 from "@/components/excersice/Excersice01";
import Excersice02 from "@/components/excersice/Excersice02";
import Excersice03 from "@/components/excersice/Excersice03";
import Excersice04 from "@/components/excersice/Excersice04";
import Excersice05 from "@/components/excersice/Excersice05";
import Excersice06 from "@/components/excersice/Excersice06";
import Excersice07 from "@/components/excersice/Excersice07";
import Excersice08 from "@/components/excersice/Excersice08";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* <Excersice01 /> */}
      {/* <Excersice02 /> */}
      {/* <Excersice03 /> */}
      {/* <Excersice04 /> */}
      {/* <Excersice05 /> */}
      {/* <Excersice06 /> */}
      {/* <Excersice07 /> */}
      <Excersice08 />
    </SafeAreaView>
  );
}
