let dishes = [
    { id: 1, dishName: "Gà luộc", price: 135000, dishType: "món chính" }
];

const validDishTypes = [
    "món chính",
    "tráng miệng",
    "khai vị"
];

function idExists(id) {
    return dishes.some(d => d.id === id);
}

function nameExists(name) {
    return dishes.some(d => d.dishName === name);
}

function isValidPrice(price) {
    return typeof price === 'number' && price > 0;
}

function isValidType(type) {
    return validDishTypes.includes(type);
}

function addDish({ id, dishName, price, dishType }) {
    if (idExists(id)) {
        console.log("ID đã tồn tại, vui lòng chọn ID khác.");
        return false;
    }
    if (nameExists(dishName)) {
        console.log("Tên món đã có trong menu.");
        return false;
    }
    if (!isValidPrice(price)) {
        console.log(`Giá món ăn phải là số lớn hơn 0.`, price);
        return false;
    }
    if (!isValidType(dishType)) {
        console.log(`Loại món không hợp lệ. Phải là 1 trong các giá trị: ${validDishTypes.join(', ')}`);
        return false;
    }

    dishes.push({ id, dishName, price, dishType });
    console.log(`Đã thêm món mới:`, { id, dishName, price, dishType });
    return true;
}

function deleteDishByName(name) {
    const idx = dishes.findIndex(d => d.dishName === name);
    if (idx === -1) {
        console.log("Tên món ăn không tồn tại trong menu.");
        return false;
    }

    let confirmed;
    if (typeof confirm === 'function') {
        confirmed = confirm(`Bạn có chắc muốn xóa món "${name}" không?`);
    } else {
        confirmed = true;
    }

    if (confirmed) {
        dishes.splice(idx, 1);
        console.log(`Đã xóa món ăn: ${name}.`);
        return true;
    } else {
        console.log("Hủy bỏ thao tác xóa.");
        return false;
    }
}

function displayDishes() {
    console.log("Danh sách món ăn trong menu:");
    dishes.forEach(dish => {
        console.log(`ID: ${dish.id}, Tên món: ${dish.dishName}, Giá: ${dish.price} VNĐ, Loại món: ${dish.dishType}`);
    });
}

function updateDishByName(name) {
    const idx = dishes.findIndex(d => d.dishName === name);
    if (idx === -1) {
        console.log("Tên món ăn không tồn tại trong menu.");
        return false;
    }

    let price, type;
    while (true) {
        if (typeof prompt === 'function') {
            price = parseFloat(prompt(`Nhập giá mới cho "${name}":`));
            type = prompt(`Nhập loại món mới cho "${name}":`);
        } else {
            return false;
        }

        if (!isValidPrice(price)) {
            console.log("Giá không hợp lệ, phải là số lớn hơn 0. Hãy thử lại.");
            continue;
        }
        if (!isValidType(type)) {
            console.log(`Loại món không hợp lệ. Các loại hợp lệ: ${validDishTypes.join(', ')}. Hãy thử lại.`);
            continue;
        }
        break;
    }

    dishes[idx].price = price;
    dishes[idx].dishType = type;
    console.log(`Cập nhật thành công món: ${name}`, dishes[idx]);
    return true;
}

function filterDishesByType(type) {
    if (!isValidType(type)) {
        console.log(`Loại món không hợp lệ. Các loại hợp lệ: ${validDishTypes.join(', ')}`);
        return [];
    }
    const matches = dishes.filter(d => d.dishType === type);
    if (matches.length === 0) {
        console.log(`Không có món nào thuộc loại "${type}" trong menu.`);
    } else {
        console.log(`Món ăn thuộc loại "${type}":`);
        matches.forEach(d => console.log(`- ${d.dishName} (Giá: ${d.price} VNĐ)`));
    }
    return matches;
}

function totalMenuPrice() {
    const total = dishes.reduce((sum, d) => sum + (typeof d.price === 'number' ? d.price : 0), 0);
    console.log(`Tổng tiền của thực đơn hiện tại là: ${total} VNĐ`);
    return total;
}
function sortDishesByPriceAsc() {
    const sorted = [...dishes].sort((a, b) => a.price - b.price);
    console.log("Món ăn theo giá tăng dần:");
    sorted.forEach(d => console.log(`- ${d.dishName}: ${d.price} VNĐ`));
    return sorted;
}

function sortDishesByPriceDesc() {
    const sorted = [...dishes].sort((a, b) => b.price - a.price);
    console.log("Món ăn theo giá giảm dần:");
    sorted.forEach(d => console.log(`- ${d.dishName}: ${d.price} VNĐ`));
    return sorted;
}

function searchDishesByPriceRange(low, high) {
    if (typeof low !== 'number' || typeof high !== 'number' || low < 0 || high < 0 || low >= high) {
        console.log('Khoảng giá không hợp lệ. Giá thấp phải nhỏ hơn giá cao và cả hai phải là số dương.');
        return [];
    }
    const matches = dishes.filter(d => d.price >= low && d.price <= high);
    if (matches.length === 0) {
        console.log('Không có món ăn nào trong khoảng giá này.');
    } else {
        console.log(`Món ăn trong khoảng giá ${low} - ${high} VNĐ:`);
        matches.forEach(d => console.log(`- ${d.dishName}: ${d.price} VNĐ`));
    }
    return matches;
}

function showMenu() {
    let choice;
    do {
        const menuText = `
            \n--- QUAN LY MON AN ---\n
            1. Hiển thị tất cả món\n
            2. Thêm món\n
            3. Xóa món theo tên\n
            4. Cập nhật món theo tên\n
            5. Lọc theo loại\n
            6. Tổng tiền menu\n
            7. Sắp xếp theo giá tăng dần\n
            8. Sắp xếp theo giá giảm dần\n
            9. Tìm theo khoảng giá\n
            0. Thoát\n
        `
        choice = prompt(menuText);
        if (choice === null) break;
        choice = choice.trim();
        switch (choice) {
            case '1':
                displayDishes();
                break;
            case '2': {
                const idStr = prompt('Nhập ID (số):');
                const id = idStr ? parseInt(idStr, 10) : NaN;
                const name = prompt('Nhập tên món:') || '';
                const priceStr = prompt('Nhập giá (số):');
                const price = priceStr ? parseFloat(priceStr) : NaN;
                const type = prompt(`Nhập loại (${validDishTypes.join(', ')}):`) || '';
                addDish({ id, dishName: name.trim(), price, dishType: type.trim() });
                break;
            }
            case '3': {
                const name = prompt('Nhập tên món cần xóa:');
                if (name === null) break;
                const ok = confirm(`Bạn có chắc muốn xóa "${name}" không?`);
                if (ok) deleteDishByName(name.trim());
                else console.log('Hủy bỏ thao tác xóa.');
                break;
            }
            case '4': {
                const name = prompt('Nhập tên món cần cập nhật:');
                if (name === null) break;
                if (!nameExists(name.trim())) {
                    console.log('Tên món ăn không tồn tại trong menu.');
                    break;
                }
                updateDishByName(name.trim());
                break;
            }
            case '5': {
                const type = prompt(`Nhập loại cần lọc (${validDishTypes.join(', ')}):`);
                if (type === null) break;
                filterDishesByType(type.trim());
                break;
            }
            case '6':
                totalMenuPrice();
                break;
            case '7':
                sortDishesByPriceAsc();
                break;
            case '8':
                sortDishesByPriceDesc();
                break;
            case '9': {
                const lowStr = prompt('Nhập giá thấp (số):');
                const highStr = prompt('Nhập giá cao (số):');
                const low = lowStr ? parseFloat(lowStr) : NaN;
                const high = highStr ? parseFloat(highStr) : NaN;
                searchDishesByPriceRange(low, high);
                break;
            }
            case '0':
                console.log('Thoát menu.');
                break;
            default:
                console.log('Lựa chọn không hợp lệ.');
        }
    } while (choice !== '0');
} 

showMenu();


