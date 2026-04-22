let phones = ["iphone", "samsung", "xiaomi", "huawei", "oppo", "vivo"];

function showProducts() {
  phones.forEach(function (phoneName, index) {
    console.log(`${index + 1} - ${phoneName}`);
  });
}

function addProduct() {
  const value = prompt("Enter the name of the phone:");

  if (value === null || value.trim() === "") {
    return;
  }

  console.clear();
  phones.push(value);
  showProducts();
}

function editProduct() {
  const index = parseInt(prompt("Enter the number of the phone to edit:")) - 1;

  if (isNaN(index) || index < 0 || index >= phones.length) {
    return console.log(
      `Invalid number. Please enter a number between 1 and ${phones.length}.`,
    );
  }

  const newValue = prompt("Enter the new name of the phone:");

  if (newValue === null || newValue.trim() === "") {
    return;
  }
  console.clear();
  phones[index] = newValue;
  showProducts();
}

function deleteProduct() {
  const index =
    parseInt(prompt("Enter the number of the phone to delete:")) - 1;

  if (isNaN(index) || index < 0 || index >= phones.length) {
    return console.log(
      `Invalid number. Please enter a number between 1 and ${phones.length}.`,
    );
  }

  console.clear();
  phones.splice(index, 1);
  showProducts();
}
