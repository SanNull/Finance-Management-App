import { useDatabaseOperations } from "@/database/useDatabaseOperations";
import { IJournalEntry } from "@/journalEntry/IJournalEntry";
import { useJournalEntryOpertations } from "@/journalEntry/useJournalEntryOperations";
import { useEffect, useState } from "react";
import {
  Button,
  Dimensions,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { JournalForm } from "../components/journal-form";

export function JournalEntryPage() {
  const [bttnPressed, setButton] = useState(false);
  const [isIncome, setIncome] = useState(false);
  const [list, setList] = useState<IJournalEntry[]>([]);
  const journalEntryOperations = useJournalEntryOpertations();

  const DEBUGDB = useDatabaseOperations();

  const onConfirm = (entry: Omit<IJournalEntry, "key">) => {
    setButton(false);
    journalEntryOperations.addEntry(entry);
  };

  const getEntries = async () => {
    setList(await journalEntryOperations.getEntryList());
  };

  const getItem = (_data: unknown, index: number): IJournalEntry => list[index];
  const getOK = (_data: unknown, index: string): IJournalEntry[] =>
    getEntriesByDate()[index];
  const getEntriesByDate = () => {
    var dates: string[] = [];
    list.forEach((element) => {
      if (dates.indexOf(element.date) == -1) {
        dates.push(element.date);
      }
    });
    var group: any = [];
    dates.forEach((element) => {
      group.push({
        title: element,
        data: list.filter((v) => v.date == element),
      });
    });
    return group;
  };

  useEffect(() => {
    getEntries();
  }, [bttnPressed]);

  return (
    <View style={styles.container}>
      <SectionList
        sections={getEntriesByDate()}
        renderItem={({ item }) => (
          <Text>
            {item.value} {item.description}{" "}
            {item.isIncome ? " Entrada " : " Saída "}
            {item.account}
            {item.tags}
          </Text>
        )}
        renderSectionHeader={({ section: { title } }) => <Text>{title}</Text>}
      />
      <JournalForm
        formVisible={bttnPressed}
        isIncome={isIncome}
        onConfirm={onConfirm}
      />
      <View style={styles.button}>
        <Button title="+" onPress={() => setButton(true)}></Button>
        <Button
          title="Remover Tabela"
          onPress={() => {
            DEBUGDB.deleteEntryDatabase();
          }}
        ></Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: Dimensions.get("window").height,
  },
  button: {
    left: "25%",
    right: "50%",
    width: "50%",
    margin: 100,
  },
  entry: {
    height: Dimensions.get("window").height / 2,
  },
  entryList: {
    width: "100%",
    //paddingHorizontal: "25%",
    borderRadius: 5,
    paddingVertical: "25%",
  },
});
