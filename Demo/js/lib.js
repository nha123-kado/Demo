const productList = [

    // GĂNG TAY

    {
        id: "01",
        name: "Găng Fushido",
        price: 250,
        image: "../assets/imges/gangfushido.png",
        type: "gang"
    },

    {
        id: "02",
        name: "Găng Punok",
        price: 300,
        image: "../assets/imges/gangpunok.png",
        type: "gang"
    },

    {
        id: "03",
        name: "Găng Rikaido",
        price: 280,
        image: "../assets/imges/gangrikaido.png",
        type: "gang"
    },

    {
        id: "04",
        name: "Găng Tay Thi Đấu",
        price: 350,
        image: "../assets/imges/gangtay.png",
        type: "gang"
    },



    // VÕ PHỤC

    {
        id: "05",
        name: "Võ Phục Fushido",
        price: 500,
        image: "../assets/imges/fushido.png",
        type: "vophuc"
    },

    {
        id: "06",
        name: "Võ Phục Rikaido",
        price: 450,
        image: "../assets/imges/rikaido.png",
        type: "vophuc"
    },

    {
        id: "07",
        name: "Võ Phục Đỏ",
        price: 400,
        image: "../assets/imges/vophuc.png",
        type: "vophuc"
    },

    {
        id: "08",
        name: "Võ Phục Punok",
        price: 550,
        image: "../assets/imges/vophucpunok.png",
        type: "vophuc"
    }

];



function addProduct(id, name, price, image, type)
{

    const productItem =
        document.createElement("div");

    productItem.setAttribute(
        "class",
        "col"
    );



    productItem.innerHTML = `

        <div class="card h-100 shadow">

            <img
                src="${image}"

                class="card-img-top"

                style="
                    height:250px;
                    object-fit:cover;
                "
            >

            <div class="card-body text-center">

                <h5 class="fw-bold">
                    ${name}
                </h5>

                <p class="text-danger fw-bold">
                    ${price}.000đ
                </p>

                <button
                    class="btn btn-danger"
                    onclick="buyProduct('${name}', '${type}')"
                >
                    Mua ngay
                </button>

            </div>

        </div>

    `;



    document
        .getElementById("product-list")
        .appendChild(productItem);

}





function buyProduct(name, type)
{

    let option = "";



    // GĂNG
    if(type === "gang")
    {

        option = `

            <label>Màu sắc:</label>

            <select class="form-select mb-3">

                <option>Đỏ</option>

                <option>Xanh</option>

            </select>

        `;
    }



    // VÕ PHỤC
    else
    {

        option = `

            <label>Size:</label>

            <select class="form-select mb-3">

                <option>M6</option>

                <option>M65</option>

                <option>M7</option>

                <option>M75</option>

                <option>M8</option>

            </select>

        `;
    }



    document.body.insertAdjacentHTML(

        "beforeend",

        `

        <div
            id="popup"

            style="
                position:fixed;
                top:0;
                left:0;
                width:100%;
                height:100%;
                background:rgba(0,0,0,0.5);

                display:flex;
                justify-content:center;
                align-items:center;

                z-index:999;
            "
        >

            <div
                style="
                    background:white;
                    padding:30px;
                    border-radius:10px;
                    width:320px;
                "
            >

                <h4 class="mb-3 text-center">
                    ${name}
                </h4>

                ${option}

                <label>Số lượng:</label>

                <input
                    type="number"
                    class="form-control mb-3"
                    value="1"
                    min="1"
                >

                <button
                    class="btn btn-success w-100 mb-2"
                    onclick="paySuccess()"
                >
                    Thanh toán
                </button>

                <button
                    class="btn btn-secondary w-100"
                    onclick="closePopup()"
                >
                    Đóng
                </button>

            </div>

        </div>

        `
    );

}




function closePopup()
{
    document
        .getElementById("popup")
        .remove();
}




function paySuccess()
{
    alert("Đặt hàng thành công!");

    closePopup();
}