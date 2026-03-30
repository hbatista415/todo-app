import React, { useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { Text, Input, Button } from '@rneui/themed';
import { CheckBox } from '@rneui/base';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Do homework', completed: false },
    { key: '2', description: 'Walk the dog', completed: true },
    { key: '3', description: 'Study React Native', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim() === '') return;

    setTasks([
      ...tasks,
      {
        key: Date.now().toString(),
        description: newTask,
        completed: false,
      },
    ]);

    setNewTask('');
  };

  const toggleTask = (key) => {
    setTasks(
      tasks.map((task) =>
        task.key === key
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskContainer}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTask(item.key)}
      />
      <Text style={item.completed ? styles.completed : styles.text}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Input
          placeholder="Enter task"
          value={newTask}
          onChangeText={setNewTask}
          containerStyle={{ flex: 1 }}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  text: {
    fontSize: 18,
  },
  completed: {
    fontSize: 18,
    textDecorationLine: 'line-through',
  },
});