let items = []

function formatearNumero(numero) {
    return numero.toLocaleString('es-ES')
}

function agregarItem() {
    const container = document.getElementById("items")

    let div = document.createElement("div")
    div.className = "item"

    div.innerHTML = `
<input placeholder="Servicio" class="desc">
<input placeholder="Precio" type="number" class="price" oninput="calcularTotal()">
`

    container.appendChild(div)
}

function calcularTotal() {
    let total = 0

    document.querySelectorAll(".price").forEach(input => {
        total += Number(input.value) || 0
    })

    document.getElementById("total").innerText = formatearNumero(total)
}

function generarPDF() {

    const { jsPDF } = window.jspdf
    let doc = new jsPDF()

    let cliente = document.getElementById("cliente").value
    let proyecto = document.getElementById("proyecto").value

    let y = 20

    // Título
    doc.setFontSize(18)
    doc.text("COTIZACIÓN", 105, y, null, null, "center")

    y += 20

    // Cliente
    doc.setFontSize(12)
    doc.text("Cliente: " + cliente, 20, y)
    y += 10
    doc.text("Proyecto: " + proyecto, 20, y)

    y += 20

    // Tabla encabezado
    doc.setFontSize(12)
    doc.text("Servicio", 20, y)
    doc.text("Precio", 150, y)

    y += 5
    doc.line(20, y, 190, y)

    y += 10

    let total = 0

    document.querySelectorAll(".item").forEach(item => {
        let desc = item.querySelector(".desc").value
        let price = Number(item.querySelector(".price").value) || 0

        doc.text(desc, 20, y)
        doc.text("$" + formatearNumero(price), 150, y)

        total += price
        y += 10
    })

    // Línea final
    doc.line(20, y, 190, y)

    y += 10

    doc.setFontSize(14)
    doc.text("Total: $" + formatearNumero(total), 150, y)

    // Footer
    y += 20
    doc.setFontSize(10)
    doc.text("Gracias por tu confianza", 105, y, null, null, "center")

    doc.save("cotizacion.pdf")
}
