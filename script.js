
const priceInput = document.querySelector("#price");
const monthsInput = document.querySelector("#months");
const serversInput = document.querySelector("#servers");

const subtotalOutput = document.querySelector("#subtotal");
const gstOutput = document.querySelector("#gst");
const totalOutput = document.querySelector("#total");

document.querySelector("#calculate").addEventListener("click", () => {

    const priceValue = priceInput.value;
    const monthsValue = monthsInput.value;
    const serversValue = serversInput.value;

    console.log("Before conversion:");
    console.log(typeof priceValue);
    console.log(typeof monthsValue);
    console.log(typeof serversValue);

    const price = Number(priceValue);
    const months = Number(monthsValue);
    const servers = Number(serversValue);

    console.log("After conversion:");
    console.log(typeof price);
    console.log(typeof months);
    console.log(typeof servers);

    const subtotal = price * months * servers;
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;

    subtotalOutput.textContent = `Subtotal: ₹${subtotal.toFixed(2)}`;
    gstOutput.textContent = `GST (18%): ₹${gst.toFixed(2)}`;
    totalOutput.textContent = `Grand Total: ₹${grandTotal.toFixed(2)}`;

});
