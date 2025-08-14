enum WeekDays {
  Monday = "Thứ Hai",
  Tuesday = "Thứ Ba",
  Wednesday = "Thứ Tư",
  Thursday = "Thứ Năm",
  Friday = "Thứ Sáu",
  Saturday = "Thứ Bảy",
  Sunday = "Chủ Nhật",
}

function printDay<T>(enumObj: T) {
  for (let day in enumObj) {
    console.log(enumObj[day as keyof typeof enumObj]);
  }
}

printDay(WeekDays);