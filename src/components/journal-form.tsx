import { useDatabaseOperations } from "@/database/useDatabaseOperations";
import { useJournalEntry } from "@/journalEntry/useJournalEntry";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { Button, Modal, TextInput, View } from "react-native";
import { TagModal } from "./tag-modal";

export function JournalForm({
  formVisible,
  isIncome,
  onConfirm,
}: {
  formVisible: boolean;
  isIncome: boolean;
  onConfirm: any;
}) {
  const [bttnPressed, setButton] = useState(false);
  const [tagBttnPressed, setTagButton] = useState(false);
  const journalEntryHook = useJournalEntry();
  const [date, setDate] = useState<Date>(new Date());
  const [dateVisible, setDateVisble] = useState(false);
  const DEBUGDB = useDatabaseOperations();

  const onTagSubmit = (tag: string) => {
    setTagButton(false);
    journalEntryHook.setTags([...journalEntryHook.journalEntry.tags, tag]);
  };

  useEffect(() => {
    journalEntryHook.setDate(format(date, "dd/MM/yyyy"));
  }, [date]);

  return (
    <View>
      <Modal visible={formVisible}>
        <Button
          title={date.toDateString()}
          onPress={() => setDateVisble(true)}
        ></Button>
        {dateVisible && (
          <DateTimePicker
            mode="date"
            value={date}
            onValueChange={(event, selectedDate) => {
              setDate(selectedDate);

              setDateVisble(false);
            }}
            onDismiss={() => setDateVisble(false)}
          />
        )}
        <TextInput
          onChangeText={journalEntryHook.setValue}
          value={journalEntryHook.journalEntry.value}
          keyboardType="numeric"
          placeholder="1000"
        ></TextInput>
        <TextInput
          onChangeText={journalEntryHook.setDescription}
          value={journalEntryHook.journalEntry.description}
          placeholder="Compras no mercado"
        ></TextInput>
        <Button title="Tags" onPress={() => setTagButton(true)}></Button>
        <Button
          title="Carteira"
          onPress={() => {
            setButton(true);
          }}
        ></Button>
        <Button
          title="Confirmar"
          onPress={() => {
            console.log("data is" + date.toDateString());
            journalEntryHook.setAccount("Conta Corrente");
            console.log("entry is" + journalEntryHook.journalEntry.date);
            journalEntryHook.setIsIncome(isIncome);
            journalEntryHook.clearFields();
            onConfirm(journalEntryHook.journalEntry);
          }}
        />
      </Modal>
      <TagModal
        formVisible={tagBttnPressed}
        onConfirm={onTagSubmit}
        tags={[]}
      ></TagModal>
    </View>
  );
}
