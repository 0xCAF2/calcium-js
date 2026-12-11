const obj = {
  name: "test",
  value: 42,
};

obj["newProp"] = "newValue";
obj.newProp2 = "newValue2";

const result = [obj.name, obj["value"], obj.newProp, obj["newProp2"]];
console.log(result);
