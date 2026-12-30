from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

bateria = robot.battery
robot.pantalla(NEGRE)
robot.text(f"{bateria} %", mida=7)
robot.espera(2)
robot.imatge("asleep" if bateria < 30 else "happy")
