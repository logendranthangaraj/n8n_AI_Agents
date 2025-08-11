// Get today's date in dd.mm.yyyy format
const today = new Date();
const dd = String(today.getDate()).padStart(2, '0');
const mm = String(today.getMonth() + 1).padStart(2, '0');
const yyyy = today.getFullYear();
const todayStr = `${dd}.${mm}.${yyyy}`;

// Filter rows where "DUE DATE" matches today's date
const filteredItems = items.filter(item => {
  return item.json["DUE DATE"] === todayStr;
});

// Return the filtered results
return filteredItems;
