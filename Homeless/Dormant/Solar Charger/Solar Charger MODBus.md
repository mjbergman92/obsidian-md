Accomplished Tasks:
- Solar Charger Load Logic Configuration![[Pasted image 20231113143332.png]]
- Read Modbus Registers from Solar Charge Controller using Windows 7 and Python Script![[Pasted image 20231113143432.png]]
```python
import minimalmodbus
import time

# Configuration Parameters
SERIAL_PORT = 'COM3'
BAUD_RATE = 115200
CONTROLLER_ID = 1

# Setup MinimalModbus
instrument = minimalmodbus.Instrument(SERIAL_PORT, CONTROLLER_ID)
instrument.serial.baudrate = BAUD_RATE
instrument.serial.bytesize = 8
instrument.serial.parity = minimalmodbus.serial.PARITY_NONE
instrument.serial.stopbits = 1
instrument.serial.timeout = 1  # seconds
instrument.mode = minimalmodbus.MODE_RTU

# Function to read a single register
def read_single_register(address, scale):
    try:
        # The read_register function reads a 16-bit register
        value = instrument.read_register(address, functioncode=4)
        return value / scale
    except minimalmodbus.NoResponseError as e:
        print(f"Error reading register 0x{address:04X}: No response from device")
        return None
    except Exception as e:
        print(f"Error reading register 0x{address:04X}: {e}")
        return None


# Function to read a high and low register and combine them
def read_dual_register(high_addr, low_addr, scale):
    high = read_single_register(high_addr, 1)
    low = read_single_register(low_addr, 1)

    if high is not None and low is not None:
        # Ensure the values are integers before the shift operation
        high_int = int(high)
        low_int = int(low)
        combined_value = (high_int << 16) | low_int
        return combined_value / scale
    else:
        return None


# Function to display register value
def display_register_value(name, value, unit):
    if value is not None:
        print(f"{name}: {value} {unit}")
    else:
        print(f"Failed to read {name}")

def main():
    while True:
        try:
            solar_voltage = read_single_register(0x3100, 100)
            display_register_value("PV Array Input Voltage", solar_voltage, "V")

            solar_current = read_single_register(0x3101, 100)
            display_register_value("PV Array Input Current", solar_current, "A")
            
            battery_soc = read_single_register(0x311A, 1)
            display_register_value("Battery SOC", battery_soc, "%")
            
            total_generated_energy = read_dual_register(0x3313, 0x3312, 100)
            display_register_value("Total Generated Energy", total_generated_energy, "kWH")
            
            battery_voltage = read_single_register(0x331A, 100)
            display_register_value("Battery Voltage", battery_voltage, "V")

            # Wait before next reading
            time.sleep(10)

        except KeyboardInterrupt:
            print("Stopping the program.")
            break

if __name__ == "__main__":
    main()
``` 

For addressing registers in the future, reference this spec pdf for the modbus protocol of the Epever product line: [[MODBUS-Protocol-v25.pdf]]