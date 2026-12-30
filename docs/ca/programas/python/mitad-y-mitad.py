from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

while True:
    x, y, angle = robot.on()
    if x < 150:
        robot.pantalla(BLAU)
        robot.text("MAR")
    else:
        robot.pantalla(VERD)
        robot.text("MUNT")
