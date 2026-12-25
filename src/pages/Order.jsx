import React from "react";

function Order() {
  return (
    <div className="flex gap-5">
      <div className="border rounded-2xl p-10 m-10">
        <form className="flex flex-col gap-3">
          <div className="flex gap-2">
            <label>Name</label>
            <input className="border rounded-md w-80" type="text" />
          </div>
          <div className="flex gap-2">
            <label>Email</label>
            <input className="border rounded-md w-80" type="email" />
          </div>
          <div className="flex gap-2">
            <label>Mobile No</label>
            <input className="border rounded-md w-80" type="number" />
          </div>
          <div className="flex gap-2">
            <label>Address</label>
            <input className="border rounded-md w-80" type="text" />
          </div>
          <div className="flex flex-col">
            <label>Payment Mode</label>
            <div className="flex gap-3">
              <input name="payment" type="radio" /> UPI
              <input name="payment" type="radio" /> Net Banking
              <input name="payment" type="radio" /> Cash On Delivery
            </div>
          </div>
        </form>
      </div>
      <div className="border">this is product details</div>
    </div>
  );
}

export default Order;
