from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

while True:
    x, y = random.randint(0, 120), random.randint(0, 120)
    radio = random.randint(4, 26)
    tinta = random.randint(0, 0xFFFFFF)
    for cx in (x, 240 - x):
        for cy in (y, 240 - y):
            robot.ordre("[tft:circle]", cx, cy, radio, tinta)
