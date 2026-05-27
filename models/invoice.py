class Invoice:
    def __init__(
        self,
        invoice_number,
        customer_name,
        customer_gstin,
        invoice_date,
        place_of_supply,

        start_km,
        end_km,

        base_fare,
        extra_km_charge,

        driver_batta,
        toll_charge,
        parking_charge,

        gst_rate,
        sac_code
    ):

        self.invoice_number = invoice_number
        self.customer_name = customer_name
        self.customer_gstin = customer_gstin
        self.invoice_date = invoice_date
        self.place_of_supply = place_of_supply

        self.start_km = start_km
        self.end_km = end_km

        self.base_fare = base_fare
        self.extra_km_charge = extra_km_charge

        self.driver_batta = driver_batta
        self.toll_charge = toll_charge
        self.parking_charge = parking_charge

        self.gst_rate = gst_rate
        self.sac_code = sac_code